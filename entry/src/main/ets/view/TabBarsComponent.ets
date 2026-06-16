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

import { initTabBarData, GoodsCategory } from '../viewmodel/InitialData';
import {
  LAYOUT_WIDTH_OR_HEIGHT,
  NORMAL_FONT_SIZE,
  BIGGER_FONT_SIZE,
  MAX_FONT_SIZE,
  MAX_OFFSET_Y,
  REFRESH_TIME,
  GOODS_EVALUATE_FONT_SIZE,
  MAX_LINES_TEXT
} from '../common/CommonConstants';
import GoodsList from './GoodsListComponent';
import WaterfallGoods from './WaterfallGoodsComponent';
import PutDownRefresh from './PutDownRefreshLayout';
import SearchView from './SearchView';
import SelectView from './SelectView';
import CartView from './CartView';
import { ListDataSource } from '../viewmodel/ListDataSource';
import promptAction from '@ohos.promptAction';

@Component
export default struct TabBar {
  private currentOffsetY: number = 0;
  private timer: number = 0;
  @State tabsIndex: number = 0;//选中的tab索引
  @State refreshStatus: boolean = false;//是否刷新状态
  @State refreshText: Resource = $r('app.string.refresh_text');
  @Provide goodsListData: ListDataSource = new ListDataSource();//共享数据源


/**
 * Tab标签构建器
 */
  @Builder
  firstTabBar() {
    Column() {
      //选中时字体变大变色
      Text($r('app.string.selected'))
        .fontSize(this.tabsIndex === 0 ? BIGGER_FONT_SIZE : NORMAL_FONT_SIZE)
        .fontColor(this.tabsIndex === 0 ? $r('app.color.text_primary') : $r('app.color.text_secondary'))
        .maxLines(MAX_LINES_TEXT)
        .minFontSize(this.tabsIndex === 0 ? NORMAL_FONT_SIZE : GOODS_EVALUATE_FONT_SIZE)
        .maxFontSize(this.tabsIndex === 0 ? BIGGER_FONT_SIZE : NORMAL_FONT_SIZE)
    }
    .width(LAYOUT_WIDTH_OR_HEIGHT)
    .height(LAYOUT_WIDTH_OR_HEIGHT)
    .justifyContent(FlexAlign.Center)
  }

  @Builder
  otherTabBar(content: Resource, index: number) {
    Column() {
      Text(content)
        .fontSize(this.tabsIndex === index + 1 ? BIGGER_FONT_SIZE : NORMAL_FONT_SIZE)
        .fontColor(this.tabsIndex === index + 1 ? $r('app.color.text_primary') : $r('app.color.text_secondary'))
        .maxLines(MAX_LINES_TEXT)
        .minFontSize(this.tabsIndex === index + 1 ? NORMAL_FONT_SIZE : GOODS_EVALUATE_FONT_SIZE)
        .maxFontSize(this.tabsIndex === index + 1 ? BIGGER_FONT_SIZE : NORMAL_FONT_SIZE)
    }
    .width(LAYOUT_WIDTH_OR_HEIGHT)
    .height(LAYOUT_WIDTH_OR_HEIGHT)
    .justifyContent(FlexAlign.Center)
  }


/**
 * 下拉刷新逻辑
 * @param event
 */
  putDownRefresh(event?: TouchEvent): void {
    if (event === undefined) {
      return;
    }
    switch (event.type) {
      case TouchType.Down:
        this.currentOffsetY = event.touches[0].y;
        break;
      case TouchType.Move:
        // 只有在未刷新状态下才检测下拉
        if (!this.refreshStatus) {
          const offsetY = event.touches[0].y - this.currentOffsetY;
          // 向下拉动超过阈值才触发刷新动画
          if (offsetY > MAX_OFFSET_Y) {
            this.refreshStatus = true;
          }
        }
        break;
      case TouchType.Cancel:
        this.refreshStatus = false;
        break;
      case TouchType.Up:
        // 只有触发了下拉刷新才执行
        if (this.refreshStatus) {
          // 清除之前的定时器，防止多次触发
          clearTimeout(this.timer);
          // 模拟后端的网络延迟以及失败情况
          this.timer = setTimeout(() => {
            // 20% chance of failure
            if (Math.random() < 0.2) {
               promptAction.showToast({ message: '刷新失败，请重试', duration: 1500 });
            } else {
               // 刷新成功，随机打乱数据
               this.goodsListData.shuffle();
               promptAction.showToast({ message: '列表已更新，发现新内容', duration: 1000 });
            }
            this.refreshStatus = false;
          }, REFRESH_TIME);
        }
        // 重置起始位置
        this.currentOffsetY = 0;
        break;
      default:
        break;
    }
  }

  aboutToDisappear() {
    clearTimeout(this.timer);
  }

  //构建主页面
  build() {
    Tabs() {
      TabContent() {
        Column() {
          if (this.refreshStatus) {
            PutDownRefresh({ refreshText: $refreshText })
          }
          SearchView()
          SelectView()
          // 瀑布流作为主滚动区域
          WaterfallGoods()
        }
        .width(LAYOUT_WIDTH_OR_HEIGHT)
        .height(LAYOUT_WIDTH_OR_HEIGHT)
        .onTouch((event?: TouchEvent) => {
          this.putDownRefresh(event);
        })
      }
      .tabBar(this.firstTabBar)

      ForEach(initTabBarData, (item: Resource, index?: number) => {
        TabContent() {
          if (this.tabsIndex === (index !== undefined ? index + 1 : 0)) {
             if (index === 3) { // Cart is now index 3 (购物车)
                CartView()
             } else {
                // 手机、服饰、家具分类页 - 统一使用瀑布流
                Column() {
                  SearchView()
                  SelectView()
                  WaterfallGoods()
                }
                .width(LAYOUT_WIDTH_OR_HEIGHT)
                .height(LAYOUT_WIDTH_OR_HEIGHT)
             }
          } else {
             // Placeholder for non-active tabs to save resources
             Column().width(LAYOUT_WIDTH_OR_HEIGHT).height(LAYOUT_WIDTH_OR_HEIGHT)
          }
        }
        .tabBar(this.otherTabBar(item, index !== undefined ? index : 0))
      })
    }
    .onChange((index: number) => {
      //tab切换监听，按分类筛选商品
      this.tabsIndex = index;
      // 根据Tab索引筛选对应分类
      if (index === 0) {
        this.goodsListData.filterByCategory(null); // 精选 - 显示全部
      } else if (index === 1) {
        this.goodsListData.filterByCategory(GoodsCategory.PHONE); // 手机
      } else if (index === 2) {
        this.goodsListData.filterByCategory(GoodsCategory.CLOTHES); // 服饰
      } else if (index === 3) {
        this.goodsListData.filterByCategory(GoodsCategory.FURNITURE); // 家居
      }
    })
    .vertical(false)
  }
}