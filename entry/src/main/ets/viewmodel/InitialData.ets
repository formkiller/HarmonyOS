/*
 * Copyright (c) 2023 Huawei Device Co., Ltd.
 * Licensed under the Apache License,Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import util from '@ohos.util';

export const initTabBarData = [
$r('app.string.mobile_phone'),
$r('app.string.clothes'),
$r('app.string.home_furnishing'),
$r('app.string.shopping_cart')
]

// 商品分类枚举
export enum GoodsCategory {
  FEATURED = 'featured',      // 精选
  PHONE = 'phone',            // 手机
  CLOTHES = 'clothes',        // 服饰
  FURNITURE = 'furniture'     // 家具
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
    this.advertisingLanguage = $r('app.string.advertising_language');
    this.evaluate = $r('app.string.evaluate');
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
  new GoodsListItemType($r('app.media.huawei_mate_60'), $r('app.string.goodsName'), 'Huawei Mate 60 Pro 华为Mate60 Pro 旗舰手机', $r('app.string.price_199'), 6999, 12580, 98, GoodsCategory.PHONE, 1.0),
  new GoodsListItemType($r('app.media.huawei_pura_70'), $r('app.string.another_goodsName'), 'Huawei Pura 70 Ultra 华为Pura70至臻版', $r('app.string.price_199'), 9999, 8721, 97, GoodsCategory.PHONE, 0.8),
  new GoodsListItemType($r('app.media.honor_magic_6'), $r('app.string.goodsName'), 'Honor Magic 6 Pro 荣耀Magic6至臻版', $r('app.string.price_199'), 5499, 6523, 95, GoodsCategory.PHONE, 1.1),
  new GoodsListItemType($r('app.media.huawei_nova_12'), $r('app.string.another_goodsName'), 'Huawei Nova 12 Pro 华为Nova12 Pro', $r('app.string.price_199'), 3999, 4892, 93, GoodsCategory.PHONE, 0.9),
  // ========== Apple Products (New) ==========
  new GoodsListItemType($r('app.media.iphone_15'), $r('app.string.goodsName'), 'Apple iPhone 15 Pro Max 钛金属蓝色 512GB', $r('app.string.price_199'), 9999, 32450, 99, GoodsCategory.PHONE, 1.0),
  new GoodsListItemType($r('app.media.ipad_pro'), $r('app.string.another_goodsName'), 'Apple iPad Pro 12.9英寸 M2芯片', $r('app.string.price_199'), 8999, 1560, 98, GoodsCategory.PHONE, 1.0), 
  new GoodsListItemType($r('app.media.macbook_air'), $r('app.string.goodsName'), 'MacBook Air 15英寸 午夜色 M2芯片', $r('app.string.price_199'), 10499, 892, 97, GoodsCategory.PHONE, 1.0),

  // ========== 服饰类商品 ==========
  new GoodsListItemType($r('app.media.down_jacket'), $r('app.string.goodsName'), 'Winter Down Jacket 冬季保暖羽绒服', $r('app.string.price_199'), 899, 6734, 91, GoodsCategory.CLOTHES, 0.75),
  new GoodsListItemType($r('app.media.casual_hoodie'), $r('app.string.another_goodsName'), 'Casual Hoodie 休闲连帽卫衣', $r('app.string.price_199'), 299, 2156, 89, GoodsCategory.CLOTHES, 1.2),
  new GoodsListItemType($r('app.media.running_shoes'), $r('app.string.goodsName'), 'Sports Running Shoes 运动跑鞋透气款', $r('app.string.price_199'), 459, 9823, 94, GoodsCategory.CLOTHES, 0.9),
  new GoodsListItemType($r('app.media.business_suit'), $r('app.string.another_goodsName'), 'Business Suit 商务西装套装', $r('app.string.price_199'), 1299, 587, 88, GoodsCategory.CLOTHES, 0.85),

  // ========== 家具类商品 ==========
  new GoodsListItemType($r('app.media.nordic_sofa'), $r('app.string.goodsName'), 'Nordic Style Sofa 北欧风格布艺沙发', $r('app.string.price_199'), 2999, 4123, 92, GoodsCategory.FURNITURE, 1.1),
  new GoodsListItemType($r('app.media.desk_lamp'), $r('app.string.another_goodsName'), 'Smart LED Desk Lamp 智能护眼台灯', $r('app.string.price_199'), 199, 7456, 96, GoodsCategory.FURNITURE, 0.8),
  new GoodsListItemType($r('app.media.dining_table'), $r('app.string.goodsName'), 'Solid Wood Dining Table 实木餐桌椅套装', $r('app.string.price_199'), 3599, 1987, 90, GoodsCategory.FURNITURE, 1.0),
  new GoodsListItemType($r('app.media.mattress'), $r('app.string.another_goodsName'), 'Memory Foam Mattress 记忆棉床垫', $r('app.string.price_199'), 1899, 5632, 93, GoodsCategory.FURNITURE, 0.9)
]

