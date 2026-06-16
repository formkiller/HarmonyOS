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

import * as commonConst from '../common/CommonConstants';
import { GoodsListItemType } from '../viewmodel/InitialData';
import { ListDataSource } from '../viewmodel/ListDataSource';
import { CartModel } from '../viewmodel/CartModel';

import promptAction from '@ohos.promptAction';

@Component
export default struct GoodsList {
  @Consume goodsListData: ListDataSource;//从TabBar接收数据源
  @Consume('pageStack') pageStack: NavPathStack;//从ListIndex接收导航栈

  private startTouchOffsetY: number = 0;
  private endTouchOffsetY: number = 0;


  @Builder
  SwipeActionEnd(item: GoodsListItemType) {
    Row() {
      Button({ type: ButtonType.Circle, stateEffect: true }) {
        Image($r('app.media.icon')) // Access icon safely
          .width(20)
          .height(20)
      }
      .width(40)
      .height(40)
      .backgroundColor($r('app.color.freshRed'))
      .onClick(() => {
        promptAction.showToast({ message: '已删除 ' + item.goodsName });
        // Logic to delete item would go here
      })
      
      Button({ type: ButtonType.Circle, stateEffect: true }) {
         Text('收藏')
           .fontColor(Color.White)
           .fontSize(12)
      }
      .width(40)
      .height(40)
      .margin({ left: 10 })
      .backgroundColor('#FFDD00') // Yellow for collection
      .onClick(() => {
         promptAction.showToast({ message: '已收藏' });
      })
    }
    .padding(10)
    .justifyContent(FlexAlign.SpaceEvenly)
  }

  @Builder
  SwipeActionStart(item: GoodsListItemType) {
    SwipeCartAction({ item: item })
  }

  build() {
    Row() {
      List({ space: commonConst.LIST_ITEM_SPACE }) {
        //懒加载渲染
        LazyForEach(this.goodsListData, (item: GoodsListItemType) => {
          ListItem() {
            // ... (Content Row) ...
            Row() {
              Column() {
                Image(item?.goodsImg)
                  .width(commonConst.LAYOUT_WIDTH_OR_HEIGHT)
                  .height(commonConst.LAYOUT_WIDTH_OR_HEIGHT)
                  .draggable(false)
                  //点击商品飞入详情页动画效果
                  .geometryTransition(item.id)
                  .clip(true)
              }
              .width(commonConst.GOODS_IMAGE_WIDTH)
              .height(commonConst.LAYOUT_WIDTH_OR_HEIGHT)
              .onClick(() => {
                this.pageStack.pushPath({ name: 'detail', param: item });
              })

              Column() {
                Text(item?.title)
                  .fontSize(commonConst.NORMAL_FONT_SIZE)
                  .maxLines(2)
                  .textOverflow({ overflow: TextOverflow.Ellipsis })

                Text(item?.advertisingLanguage)
                  .fontColor($r('app.color.gray'))
                  .fontSize(commonConst.GOODS_EVALUATE_FONT_SIZE)
                  .margin({ right: commonConst.MARGIN_RIGHT })

                Row() {
                  Text(item?.reviewCount + '条评价 ' + item?.positiveRate + '%好评')
                    .fontSize(commonConst.GOODS_EVALUATE_FONT_SIZE)
                    .fontColor($r('app.color.deepGray'))
                    .width(commonConst.EVALUATE_WIDTH)
                  Text('¥' + (item?.priceVal || 0)).fontSize(commonConst.NORMAL_FONT_SIZE).fontColor($r('app.color.freshRed'))
                }
                .justifyContent(FlexAlign.SpaceAround)
                .width(commonConst.GOODS_LIST_WIDTH)
              }
              .padding(commonConst.GOODS_LIST_PADDING)
              .width(commonConst.GOODS_FONT_WIDTH)
              .height(commonConst.LAYOUT_WIDTH_OR_HEIGHT)
              .justifyContent(FlexAlign.SpaceBetween)
            }
            .justifyContent(FlexAlign.SpaceBetween)
            .height(commonConst.GOODS_LIST_HEIGHT)
            .width(commonConst.LAYOUT_WIDTH_OR_HEIGHT)
            .backgroundColor($r('app.color.card_background'))
            .borderRadius(12)
          }
          .swipeAction({ 
            start: this.SwipeActionStart(item),//左滑显示start组件
            end: this.SwipeActionEnd(item)//右滑显示end组件
          })
          .onTouch((event?: TouchEvent) => {
             // ... existing touch logic for lazy load ...
             if (event === undefined) return;
             // We need to keep this logic but careful not to conflict with swipe
             // SwipeAction consumes horizontal touch, so vertical scroll/touch logic is likely fine.
             // But let's keep it simple.
             switch (event.type) {
              case TouchType.Down:
                this.startTouchOffsetY = event.touches[0].y;
                break;
              case TouchType.Up:
                this.startTouchOffsetY = event.touches[0].y;
                break;
              case TouchType.Move:
                if (this.startTouchOffsetY - this.endTouchOffsetY > 0) {
                  this.goodsListData.pushData();
                }
                break;
            }
          })

        }, (item: GoodsListItemType) => item.id)
      }
      .width(commonConst.GOODS_LIST_WIDTH)
    }
    .justifyContent(FlexAlign.Center)
    .width(commonConst.LAYOUT_WIDTH_OR_HEIGHT)
  }
}

// 独立的滑动购物车操作组件，支持数量选择
@Component
struct SwipeCartAction {
  @State quantity: number = 1;
  item: GoodsListItemType | null = null;

  build() {
    Column() {
      // 数量选择器
      Row() {
        Button('-')
          .type(ButtonType.Circle)
          .width(28)
          .height(28)
          .fontSize(16)
          .fontColor(this.quantity <= 1 ? '#999999' : '#333333')
          .backgroundColor('#F0F0F0')
          .onClick(() => {
            if (this.quantity > 1) {
              this.quantity -= 1;
            }
          })
        
        Text(this.quantity.toString())
          .fontSize(14)
          .fontWeight(FontWeight.Medium)
          .fontColor('#333333')
          .width(30)
          .textAlign(TextAlign.Center)
        
        Button('+')
          .type(ButtonType.Circle)
          .width(28)
          .height(28)
          .fontSize(16)
          .fontColor('#333333')
          .backgroundColor('#F0F0F0')
          .onClick(() => {
            if (this.quantity < 99) {
              this.quantity += 1;
            }
          })
      }
      .justifyContent(FlexAlign.Center)
      .margin({ bottom: 8 })

      // 加入购物车按钮
      Button('加入购物车')
        .type(ButtonType.Normal)
        .width(100)
        .height(36)
        .fontSize(13)
        .fontColor(Color.White)
        .backgroundColor('#007DFF')
        .borderRadius(18)
        .onClick(() => {
          if (this.item) {
            CartModel.addToCart(this.item, this.quantity);
            promptAction.showToast({ message: '已加入购物车 x' + this.quantity });
            this.quantity = 1; // 重置数量
          }
        })
    }
    .height('100%')
    .padding({ left: 10, right: 10 })
    .justifyContent(FlexAlign.Center)
    .backgroundColor('#FFFFFF')
  }
}