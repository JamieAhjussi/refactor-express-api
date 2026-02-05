import { db } from "../utils/db.js";
import { ObjectId } from "mongodb";

const ProductRepository = {
  async findMany(query) {
    // เด็กคลัง: "รับใบสั่งของมา (query) แล้วไปหยิบของใส่รถเข็นให้ 10 ชิ้น"
    return await db.collection("products").find(query).limit(10).toArray();
  },

  async findOneById(id) {
    const objectId = new ObjectId(id);
    return await db.collection("products").findOne({ _id: objectId });
  },

  async create(data) {
    return await db.collection("products").insertOne(data);
  },

  async update(id, data) {
    const objectId = new ObjectId(id);
    return await db.collection("products").updateOne({ _id: objectId }, { $set: data });
  },

  async delete(id) {
    const objectId = new ObjectId(id);
    return await db.collection("products").deleteOne({ _id: objectId });
  },
};

export default ProductRepository;