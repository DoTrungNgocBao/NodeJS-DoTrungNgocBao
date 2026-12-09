
const API = '/api/tasks';

const $ = id => document.getElementById(id);

const statusLabels = {
    pending: 'Đang chờ',
    in_progress: 'Đang thực hiện',
    completed: 'Hoàn thành'
};

const priorityLabels = {
    low: 'Thấp',
    medium: 'Trung bình',
    high: 'Cao'
};

let allTasks = [];
let filteredTasks = [];
let deleteId = null;
let toastTimer;
let loadVersion = 0;

// Bảo vệ giao diện khỏi dữ liệu HTML không an toàn
function escapeHTML(value) {
    return String(value ?? '').replace(
        /[&<>"']/g,
        char => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[char]
    );
}

// Thông báo
function notify(message, error = false) {
    $('toast').textContent = message;

    $('toast').className = error
        ? 'show error'
        : 'show';

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        $('toast').className = '';
    }, 4000);
}

// Hiển thị phản hồi API
function showAPI(method, url, status, data) {
    $('endpoint').textContent = `${method} ${url}`;

    $('httpCode').textContent =
        status ? `HTTP ${status}` : 'NETWORK ERROR';

    $('httpCode').style.color =
        status >= 200 && status < 300
            ? '#39ff14'
            : '#fb7185';

    $('output').textContent =
        JSON.stringify(data, null, 2);
}

// Gọi RESTful API
async function request(
    url,
    method = 'GET',
    body,
    silent = false
) {
    let response;
    let data;

    try {
        response = await fetch(url, {
            method,
            headers: {
                'Content-Type': 'application/json'
            },
            ...(body !== undefined
                ? { body: JSON.stringify(body) }
                : {})
        });

        data = await response.json();

    } catch {
        showAPI(method, url, 0, {
            success: false,
            message: 'Không thể kết nối máy chủ.'
        });

        throw new Error(
            'Không thể kết nối máy chủ.'
        );
    }

    if (!silent || !response.ok) {
        showAPI(method, url, response.status, data);
    }

    if (!response.ok) {
        throw new Error(
            data.message || 'API xảy ra lỗi.'
        );
    }

    return data;
}

// Ngày hiện tại
function today() {
    const now = new Date();

    return [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, '0'),
        String(now.getDate()).padStart(2, '0')
    ].join('-');
}

function formatDate(value) {
    return String(value || '')
        .slice(0, 10)
        .split('-')
        .reverse()
        .join('/');
}

// Thống kê
function renderStats() {
    const total = allTasks.length;

    const pending = allTasks.filter(
        t => t.status === 'pending'
    ).length;

    const progress = allTasks.filter(
        t => t.status === 'in_progress'
    ).length;

    const completed = allTasks.filter(
        t => t.status === 'completed'
    ).length;

    $('total').textContent =
        String(total).padStart(2, '0');

    $('pending').textContent =
        String(pending).padStart(2, '0');

    $('progress').textContent =
        String(progress).padStart(2, '0');

    $('completed').textContent =
        String(completed).padStart(2, '0');

    const percent = total
        ? Math.round(completed / total * 100)
        : 0;

    $('percent').textContent = `${percent}%`;
    $('bar').style.width = `${percent}%`;

    $('progressText').textContent =
        `${completed}/${total} công việc đã hoàn thành.`;
}

// Hiển thị danh sách
function renderTasks() {
    const keyword =
        $('search').value.trim().toLowerCase();

    const tasks = filteredTasks.filter(task =>
        `${task.title} ${task.description}`
            .toLowerCase()
            .includes(keyword)
    );

    $('resultCount').textContent =
        `Hiển thị ${tasks.length}/${allTasks.length} công việc`;

    if (tasks.length === 0) {
        $('taskList').innerHTML = `
            <div class="empty">
                <h2>◈ NO TASKS FOUND</h2>
                <p>Không có công việc phù hợp.</p>
            </div>
        `;

        return;
    }

    $('taskList').innerHTML = tasks.map(task => {
        const id = escapeHTML(task._id);
        const priority = escapeHTML(task.priority);
        const status = escapeHTML(task.status);

        const overdue =
            task.deadline < today() &&
            task.status !== 'completed';

        return `
            <article class="task-card ${priority}">
                <div class="tags">
                    <span class="tag ${priority}">
                        ${priority.toUpperCase()} PRIORITY
                    </span>

                    <span class="tag ${status}">
                        ${escapeHTML(statusLabels[task.status])}
                    </span>
                </div>

                <h3>${escapeHTML(task.title)}</h3>

                <p>${escapeHTML(
                    task.description || 'Không có mô tả'
                )}</p>

                <div class="deadline ${overdue ? 'overdue' : ''}">
                    ◷ Thời hạn:
                    ${escapeHTML(formatDate(task.deadline))}
                    ${overdue ? ' • QUÁ HẠN' : ''}
                </div>

                <div class="actions">
                    <button data-action="view" data-id="${id}">
                        ◉ CHI TIẾT
                    </button>

                    <button data-action="edit" data-id="${id}">
                        ✎ SỬA
                    </button>

                    <button class="danger"
                        data-action="delete" data-id="${id}">
                        ✕ XÓA
                    </button>

                    ${task.status !== 'completed' ? `
                        <button class="primary"
                            data-action="complete"
                            data-id="${id}">
                            ✓ XONG
                        </button>
                    ` : ''}
                </div>
            </article>
        `;
    }).join('');
}

// Đọc dữ liệu MongoDB thông qua API
async function loadTasks(silent = false) {
    const version = ++loadVersion;

    const params = new URLSearchParams();

    if ($('statusFilter').value) {
        params.set(
            'status',
            $('statusFilter').value
        );
    }

    if ($('priorityFilter').value) {
        params.set(
            'priority',
            $('priorityFilter').value
        );
    }

    const query = params.toString();

    const url = query
        ? `${API}?${query}`
        : API;

    try {
        const all = await request(
            API, 'GET', undefined, true
        );

        const result = await request(
            url, 'GET', undefined, silent
        );

        if (version !== loadVersion) return;

        allTasks = all.data;
        filteredTasks = result.data;

        renderStats();
        renderTasks();

        $('connection').textContent =
            '● MONGODB ONLINE';

        $('connection').style.color = '#39ff14';

    } catch (error) {
        if (version !== loadVersion) return;

        $('connection').textContent =
            '● DATABASE OFFLINE';

        $('connection').style.color = '#fb7185';

        $('resultCount').textContent = error.message;

        notify(error.message, true);
    }
}

// Mở form thêm
$('addTask').onclick = () => {
    $('taskForm').reset();

    $('taskId').value = '';
    $('formTitle').textContent = 'TẠO CÔNG VIỆC';
    $('deadline').value = today();
    $('priority').value = 'medium';
    $('status').value = 'pending';

    $('taskDialog').showModal();
};

// Mở form sửa
async function editTask(id) {
    const result = await request(`${API}/${id}`);
    const task = result.data;

    $('taskId').value = task._id;
    $('title').value = task.title;
    $('description').value = task.description;
    $('deadline').value = task.deadline;
    $('priority').value = task.priority;
    $('status').value = task.status;

    $('formTitle').textContent = 'CHỈNH SỬA CÔNG VIỆC';

    $('taskDialog').showModal();
}

// Xem chi tiết
async function viewTask(id) {
    const result = await request(`${API}/${id}`);
    const task = result.data;

    const details = [
        ['OBJECT ID', task._id],
        ['TIÊU ĐỀ', task.title],
        ['MÔ TẢ', task.description],
        ['THỜI HẠN', formatDate(task.deadline)],
        ['ƯU TIÊN', priorityLabels[task.priority]],
        ['TRẠNG THÁI', statusLabels[task.status]],
        ['NGÀY TẠO', new Date(
            task.createdAt
        ).toLocaleString('vi-VN')],
        ['CẬP NHẬT', new Date(
            task.updatedAt
        ).toLocaleString('vi-VN')]
    ];

    $('detailContent').innerHTML = details.map(
        ([label, value]) => `
            <div class="detail">
                <small>${escapeHTML(label)}</small>
                ${escapeHTML(value)}
            </div>
        `
    ).join('');

    $('detailDialog').showModal();
}

// Thêm hoặc sửa công việc
$('taskForm').onsubmit = async event => {
    event.preventDefault();

    const id = $('taskId').value;

    const body = {
        title: $('title').value.trim(),
        description: $('description').value.trim(),
        deadline: $('deadline').value,
        priority: $('priority').value,
        status: $('status').value
    };

    $('saveTask').disabled = true;

    try {
        const result = await request(
            id ? `${API}/${id}` : API,
            id ? 'PUT' : 'POST',
            body
        );

        $('taskDialog').close();
        notify(result.message);

        await loadTasks(true);

    } catch (error) {
        notify(error.message, true);

    } finally {
        $('saveTask').disabled = false;
    }
};

// Xác nhận xóa
function askDelete(id) {
    const task = allTasks.find(t => t._id === id);

    if (!task) return;

    deleteId = id;

    $('deleteMessage').textContent =
        `Bạn có muốn xóa công việc "${task.title}" không?`;

    $('deleteDialog').showModal();
}

$('confirmDelete').onclick = async () => {
    if (!deleteId) return;

    $('confirmDelete').disabled = true;

    try {
        const result = await request(
            `${API}/${deleteId}`,
            'DELETE'
        );

        deleteId = null;

        $('deleteDialog').close();
        notify(result.message);

        await loadTasks(true);

    } catch (error) {
        notify(error.message, true);

    } finally {
        $('confirmDelete').disabled = false;
    }
};

// Đánh dấu hoàn thành
async function completeTask(id) {
    const result = await request(
        `${API}/${id}`,
        'GET',
        undefined,
        true
    );

    const task = result.data;

    await request(`${API}/${id}`, 'PUT', {
        title: task.title,
        description: task.description,
        deadline: task.deadline,
        priority: task.priority,
        status: 'completed'
    });

    notify('Đã hoàn thành công việc.');

    await loadTasks(true);
}

// Điều khiển các nút
$('taskList').onclick = async event => {
    const button = event.target.closest(
        'button[data-action]'
    );

    if (!button || button.disabled) return;

    const { action, id } = button.dataset;

    button.disabled = true;

    try {
        if (action === 'view') await viewTask(id);
        if (action === 'edit') await editTask(id);
        if (action === 'delete') askDelete(id);
        if (action === 'complete') await completeTask(id);

    } catch (error) {
        notify(error.message, true);

    } finally {
        button.disabled = false;
    }
};

// Tìm kiếm và lọc
$('search').oninput = renderTasks;

$('statusFilter').onchange = () => loadTasks();

$('priorityFilter').onchange = () => loadTasks();

$('refresh').onclick = () => loadTasks();

$('reset').onclick = () => {
    $('search').value = '';
    $('statusFilter').value = '';
    $('priorityFilter').value = '';

    loadTasks();
};

// Đóng hộp thoại
$('cancelForm').onclick = () =>
    $('taskDialog').close();

$('closeDetail').onclick = () =>
    $('detailDialog').close();

$('cancelDelete').onclick = () => {
    deleteId = null;
    $('deleteDialog').close();
};

$('deleteDialog').onclose = () => {
    deleteId = null;
};

// Đồng hồ hệ thống
function updateClock() {
    $('clock').textContent =
        new Date().toLocaleString('vi-VN');
}

updateClock();

setInterval(updateClock, 1000);

// Khởi động
loadTasks();
