import util from "@ohos:util";
export const initTabBarData = [
    { "id": 16777227, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" },
    { "id": 16777222, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" },
    { "id": 16777226, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" },
    { "id": 16777254, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }
];
// 商品分类枚举
export enum GoodsCategory {
    FEATURED = "featured",
    PHONE = "phone",
    CLOTHES = "clothes",
    FURNITURE = "furniture" // 家具
}
export class GoodsListItemType {
    id: string; // Unique ID for LazyForEach
    goodsImg: Resource;
    goodsName: Resource;
    title: string;
    advertisingLanguage: Resource;
    evaluate: Resource;
    price: Resource;
    priceVal: number;
    reviewCount: number; // 评价数 0-10000
    positiveRate: number; // 好评率 70-100
    category: GoodsCategory; // 商品分类
    aspectRatio: number; // 图片宽高比
    constructor(goodsImg: Resource, goodsName: Resource, title: string, price: Resource, priceVal: number, reviewCount: number, positiveRate: number, category: GoodsCategory, aspectRatio?: number) {
        this.id = util.generateRandomUUID(true);
        this.goodsImg = goodsImg;
        this.goodsName = goodsName;
        this.title = title;
        this.advertisingLanguage = { "id": 16777220, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" };
        this.evaluate = { "id": 16777224, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" };
        this.price = price;
        this.priceVal = priceVal;
        this.reviewCount = reviewCount;
        this.positiveRate = positiveRate;
        this.category = category;
        // 如果未提供比例，则随机生成 0.8 到 1.2 之间的比例
        this.aspectRatio = aspectRatio || (0.8 + Math.random() * 0.4);
    }
}
export const goodsInitialList: GoodsListItemType[] = [
    // ========== 手机类商品 ==========
    new GoodsListItemType({ "id": 16777264, "type": 20000, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, { "id": 16777225, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 'Huawei Mate 60 Pro 华为Mate60 Pro 旗舰手机', { "id": 16777228, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 6999, 12580, 98, GoodsCategory.PHONE, 1.0),
    new GoodsListItemType({ "id": 16777266, "type": 20000, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, { "id": 16777221, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 'Huawei Pura 70 Ultra 华为Pura70至臻版', { "id": 16777228, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 9999, 8721, 97, GoodsCategory.PHONE, 0.8),
    new GoodsListItemType({ "id": 16777263, "type": 20000, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, { "id": 16777225, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 'Honor Magic 6 Pro 荣耀Magic6至臻版', { "id": 16777228, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 5499, 6523, 95, GoodsCategory.PHONE, 1.1),
    new GoodsListItemType({ "id": 16777265, "type": 20000, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, { "id": 16777221, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 'Huawei Nova 12 Pro 华为Nova12 Pro', { "id": 16777228, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 3999, 4892, 93, GoodsCategory.PHONE, 0.9),
    // ========== Apple Products (New) ==========
    new GoodsListItemType({ "id": 16777256, "type": 20000, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, { "id": 16777225, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 'Apple iPhone 15 Pro Max 钛金属蓝色 512GB', { "id": 16777228, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 9999, 32450, 99, GoodsCategory.PHONE, 1.0),
    new GoodsListItemType({ "id": 16777255, "type": 20000, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, { "id": 16777221, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 'Apple iPad Pro 12.9英寸 M2芯片', { "id": 16777228, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 8999, 1560, 98, GoodsCategory.PHONE, 1.0),
    new GoodsListItemType({ "id": 16777257, "type": 20000, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, { "id": 16777225, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 'MacBook Air 15英寸 午夜色 M2芯片', { "id": 16777228, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 10499, 892, 97, GoodsCategory.PHONE, 1.0),
    // ========== 服饰类商品 ==========
    new GoodsListItemType({ "id": 16777262, "type": 20000, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, { "id": 16777225, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 'Winter Down Jacket 冬季保暖羽绒服', { "id": 16777228, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 899, 6734, 91, GoodsCategory.CLOTHES, 0.75),
    new GoodsListItemType({ "id": 16777259, "type": 20000, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, { "id": 16777221, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 'Casual Hoodie 休闲连帽卫衣', { "id": 16777228, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 299, 2156, 89, GoodsCategory.CLOTHES, 1.2),
    new GoodsListItemType({ "id": 16777269, "type": 20000, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, { "id": 16777225, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 'Sports Running Shoes 运动跑鞋透气款', { "id": 16777228, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 459, 9823, 94, GoodsCategory.CLOTHES, 0.9),
    new GoodsListItemType({ "id": 16777258, "type": 20000, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, { "id": 16777221, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 'Business Suit 商务西装套装', { "id": 16777228, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 1299, 587, 88, GoodsCategory.CLOTHES, 0.85),
    // ========== 家具类商品 ==========
    new GoodsListItemType({ "id": 16777268, "type": 20000, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, { "id": 16777225, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 'Nordic Style Sofa 北欧风格布艺沙发', { "id": 16777228, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 2999, 4123, 92, GoodsCategory.FURNITURE, 1.1),
    new GoodsListItemType({ "id": 16777260, "type": 20000, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, { "id": 16777221, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 'Smart LED Desk Lamp 智能护眼台灯', { "id": 16777228, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 199, 7456, 96, GoodsCategory.FURNITURE, 0.8),
    new GoodsListItemType({ "id": 16777261, "type": 20000, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, { "id": 16777225, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 'Solid Wood Dining Table 实木餐桌椅套装', { "id": 16777228, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 3599, 1987, 90, GoodsCategory.FURNITURE, 1.0),
    new GoodsListItemType({ "id": 16777267, "type": 20000, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, { "id": 16777221, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 'Memory Foam Mattress 记忆棉床垫', { "id": 16777228, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" }, 1899, 5632, 93, GoodsCategory.FURNITURE, 0.9)
];
