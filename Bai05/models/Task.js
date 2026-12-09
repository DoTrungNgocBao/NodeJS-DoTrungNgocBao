
const { ObjectId } = require('mongodb');
const { getDB } = require('./dbConnection');

class Task {
    static collection() {
        return getDB().collection('tasks');
    }

    // Lấy danh sách công việc
    static async findAll(filter = {}) {
        return this.collection()
            .find(filter)
            .sort({ createdAt: -1, _id: -1 })
            .toArray();
    }

    // Xem chi tiết công việc
    static async findById(id) {
        return this.collection().findOne({
            _id: new ObjectId(id)
        });
    }

    // Thêm công việc
    static async create(data) {
        const now = new Date();

        const task = {
            ...data,
            createdAt: now,
            updatedAt: now
        };

        const result = await this.collection()
            .insertOne(task);

        return {
            ...task,
            _id: result.insertedId
        };
    }

    // Cập nhật công việc
    static async update(id, data) {
        return this.collection().findOneAndUpdate(
            {
                _id: new ObjectId(id)
            },
            {
                $set: {
                    ...data,
                    updatedAt: new Date()
                }
            },
            {
                returnDocument: 'after',
                includeResultMetadata: false
            }
        );
    }

    // Xóa công việc
    static async delete(id) {
        const result = await this.collection()
            .deleteOne({
                _id: new ObjectId(id)
            });

        return result.deletedCount > 0;
    }
}

module.exports = Task;
