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

import { GoodsListItemType } from '../viewmodel/InitialData';
import { ListDataSource } from '../viewmodel/ListDataSource';
import { MAX_DATA_LENGTH, NORMAL_FONT_SIZE } from '../common/CommonConstants';

/**
 * 瀑布流商品列表组件 - 淘宝风格
 * 简洁的卡片设计：图片 + 标题 + 价格 + 销量
 */
@Component
export default struct WaterfallGoods {
  @Consume goodsListData: ListDataSource;
  @Consume('pageStack') pageStack: NavPathStack;

  @State isNoMoreData: boolean = false;

  @Builder
  footer() {
    Row() {
      if (this.isNoMoreData) {
        Text($r('app.string.to_bottom'))
          .fontSize(NORMAL_FONT_SIZE)
          .fontColor('#999999')
          .margin({ top: 10, bottom: 20 })
      } else {
         // Loading text or spinner could go here
      }
    }
    .width('100%')
    .justifyContent(FlexAlign.Center)
  }

  private listener: DataChangeListener = {
    onDataReloaded: () => { this.checkMoreData() },
    onDataAdd: (index: number) => { this.checkMoreData() },
    onDataChange: (index: number) => { this.checkMoreData() },
    onDataDelete: (index: number) => { this.checkMoreData() },
    onDataMove: (from: number, to: number) => { this.checkMoreData() },
    // Implement standard interface methods required by the compiler
    onDataAdded: (index: number) => { this.checkMoreData() },
    onDataDeleted: (index: number) => { this.checkMoreData() },
    onDataChanged: (index: number) => { this.checkMoreData() },
    onDataMoved: (from: number, to: number) => { this.checkMoreData() },
    onDatasetChange: (dataOperations: DataOperation[]) => { this.checkMoreData() }
  }

  checkMoreData() {
    this.isNoMoreData = this.goodsListData.totalCount() >= MAX_DATA_LENGTH;
  }

  aboutToAppear() {
    this.goodsListData.registerDataChangeListener(this.listener);
    this.checkMoreData();
  }

  aboutToDisappear() {
    this.goodsListData.unregisterDataChangeListener(this.listener);
  }

  // 格式化销量显示
  private formatSales(count: number): string {
    if (count >= 10000) {
      return (count / 10000).toFixed(1) + '万人付款';
    } else if (count >= 1000) {
      return Math.floor(count / 1000) + '000+人付款';
    }
    return count + '人付款';
  }

  // Scroller 控制器
  private scroller: Scroller = new Scroller();

  @Builder
  ProductCard(item: GoodsListItemType, index: number) {
    Column() {
      // 商品图片 - 宽度100%，高度由比例决定
      Image(item?.goodsImg)
        .width('100%')
        .aspectRatio(item?.aspectRatio || 1)
        .objectFit(ImageFit.Cover) // 使用 Cover 填充，避免留白
        .borderRadius({ topLeft: 12, topRight: 12 }) // 仅顶部圆角
        .draggable(false)
        .backgroundColor('#F5F5F5') // 图片占位背景

      // 商品信息区域
      Column() {
        // 商品标题 - 最多两行，深灰
        Text(item?.title)
          .fontSize(14)
          .fontColor('#333333')
          .fontWeight(FontWeight.Medium)
          .maxLines(2)
          .textOverflow({ overflow: TextOverflow.Ellipsis })
          .lineHeight(20)
          .margin({ bottom: 8 })

        // 价格与标签区域
        Row() {
          // 价格
          Row() {
            Text('¥')
              .fontSize(12)
              .fontColor('#FF4500') // 淘宝红
              .fontWeight(FontWeight.Bold)
              .baselineOffset(-2)
            Text(item?.priceVal?.toString() || '0')
              .fontSize(18)
              .fontColor('#FF4500')
              .fontWeight(FontWeight.Bold)
          }.alignItems(VerticalAlign.Bottom)

          // 可以添加标签，例如 "包邮"
          // Text('包邮').fontSize(10).fontColor('#FF4500').borderColor('#FF4500').borderWidth(1).borderRadius(2).padding(2).margin({left: 5})
        }
        .width('100%')
        .alignItems(VerticalAlign.Bottom)
        .margin({ bottom: 4 })

        // 底部辅助信息：销量
        Text(this.formatSales(item?.reviewCount || 0))
          .fontSize(11)
          .fontColor('#999999')
      }
      .width('100%')
      .padding(10) // 内容区内边距
      .backgroundColor(Color.White)
      .borderRadius({ bottomLeft: 12, bottomRight: 12 }) // 底部圆角
      .alignItems(HorizontalAlign.Start)
    }
    .width('100%')
    .backgroundColor(Color.White)
    .borderRadius(12) // 整体圆角
    .shadow({ radius: 5, color: 'rgba(0,0,0,0.06)', offsetY: 2 }) // 柔和阴影
    .clip(false) // 允许阴影溢出
    .onClick(() => {
      this.pageStack.pushPath({ name: 'detail', param: item });
    })
  }

  build() {
    Stack({ alignContent: Alignment.BottomEnd }) {
      WaterFlow({ scroller: this.scroller, footer: this.footer }) {
        LazyForEach(this.goodsListData, (item: GoodsListItemType, index: number) => {
          FlowItem() {
            this.ProductCard(item, index)
          }
          .width('100%') // 强制 FlowItem 填满列宽
        }, (item: GoodsListItemType) => item.id)
      }

      .columnsTemplate('1fr 1fr') // 固定两列
      .columnsGap(10) // 列间距
      .rowsGap(10)    // 行间距
      .padding({ left: 10, right: 10, bottom: 20 }) // 整体内边距
      .width('100%')
      .height('100%')

      .backgroundColor('#F5F5F5') // 页面背景灰
      .cachedCount(2) // 性能优化：缓存2项
      .scrollBar(BarState.Off)
      .edgeEffect(EdgeEffect.Spring)
      .onReachEnd(() => {
        this.goodsListData.pushData();
      })

      // 回到顶部按钮
      Button({ type: ButtonType.Circle, stateEffect: true }) {
        Column() {
          Text('TOP')
            .fontSize(10)
            .fontColor('#666666')
            .fontWeight(FontWeight.Bold)
        }
        .justifyContent(FlexAlign.Center)
        .alignItems(HorizontalAlign.Center)
        .width('100%')
        .height('100%')
      }
      .width(40)
      .height(40)
      .backgroundColor('rgba(255,255,255,0.9)')
      .shadow({ radius: 4, color: 'rgba(0,0,0,0.15)', offsetY: 2 })
      .margin({ right: 16, bottom: 30 }) // 调整位置
      .onClick(() => {
        this.scroller.scrollTo({ xOffset: 0, yOffset: 0, animation: { duration: 300 } });
      })
    }
    .width('100%')
    .backgroundColor('#F5F5F5')
    .layoutWeight(1) // 自动填充剩余高度
  }
}



