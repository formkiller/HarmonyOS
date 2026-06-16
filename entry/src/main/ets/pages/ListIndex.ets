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

import TabBar from '../view/TabBarsComponent';
import { LAYOUT_WIDTH_OR_HEIGHT, STORE } from '../common/CommonConstants';

import promptAction from '@ohos.promptAction';
import { ConfigurationConstant } from '@kit.AbilityKit';
import { common } from '@kit.AbilityKit';

import GoodsDetail from '../view/GoodsDetail';
import { GoodsListItemType } from '../viewmodel/InitialData';

@Entry
@Component
struct ListIndex {
  private context = getContext(this) as common.UIAbilityContext;
  @Provide('pageStack') pageStack: NavPathStack = new NavPathStack();

  // ====================== 帧率测试新增状态变量开始 ======================
  @State scrollCount: number = 0; // 滑动事件触发次数
  private startTime: number = 0; // 滑动开始时间戳
  private isScrolling: boolean = false; // 是否正在滑动
  private lastMoveTime: number = 0; // 上次移动时间，用于去抖
  // ====================== 帧率测试新增状态变量结束 ======================

  aboutToAppear() {
    AppStorage.setOrCreate('cartList', []); // CartItemType[] array
    const startTime = AppStorage.get<number>('appStartTime');
    if (startTime !== undefined && startTime !== null) {
      const endTime = Date.now();
      const totalCost = endTime - startTime;
      console.info(`[性能测试] 应用冷启动总耗时: ${totalCost} ms`);
    }
  }

  // ====================== 帧率测试新增方法开始 ======================
  /**
   * 触摸开始：重置计数器和时间
   */
  onTouchStart() {
    this.startTime = Date.now();
    this.scrollCount = 0;
    this.isScrolling = true;
    this.lastMoveTime = this.startTime;
    console.info('[帧率测试] 开始滑动');
  }

  /**
   * 触摸移动：计算滑动频率，添加去抖优化
   */
  onTouchMove() {
    if (!this.isScrolling) {
      return;
    }

    const now = Date.now();
    if (now - this.lastMoveTime > 4) {
      this.scrollCount += 1;
      this.lastMoveTime = now;
    }
  }

  /**
   * 触摸结束：计算并输出估算帧率
   */
  onTouchEnd() {
    if (!this.isScrolling) {
      return;
    }

    this.isScrolling = false;
    const duration = (Date.now() - this.startTime) / 1000; // 转换为秒

    if (duration > 0.1) { // 仅当滑动时间大于0.1秒时才计算，避免瞬时操作
      const estimatedFps = (this.scrollCount / duration).toFixed(1);
      console.info(`[帧率测试] 滑动估算帧率: ${estimatedFps} FPS`);

      // 判断是否达到40+ FPS的目标
      if (parseFloat(estimatedFps) >= 40) {
        console.info(`[帧率测试] ✓ 达到目标帧率 (>=40 FPS)`);
      } else {
        console.info(`[帧率测试] ✗ 未达到目标帧率 (<40 FPS)`);
      }
    } else {
      console.info(`[帧率测试] 滑动时间过短，忽略本次测量`);
    }

    // 重置状态
    this.scrollCount = 0;
  }
  // ====================== 帧率测试新增方法结束 ======================

  @Builder
  NavigationMenus() {
    // ... (keep existing menus) ...
    Row() {
      Text('主题')
        .fontSize(16)
        .fontColor($r('app.color.text_primary'))
        .onClick(() => {
          this.showThemeDialog();
        })
    }
  }

  // ... (keep showThemeDialog) ...
  showThemeDialog() {
    promptAction.showActionMenu({
      title: '选择主题',
      buttons: [
        { text: '浅色模式', color: '#000000' },
        { text: '深色模式', color: '#000000' },
        { text: '跟随系统', color: '#000000' }
      ]
    }, (err, data) => {
      if (err) return;
      let colorMode = ConfigurationConstant.ColorMode.COLOR_MODE_NOT_SET;
      if (data.index === 0) {
        colorMode = ConfigurationConstant.ColorMode.COLOR_MODE_LIGHT;
      } else if (data.index === 1) {
        colorMode = ConfigurationConstant.ColorMode.COLOR_MODE_DARK;
      }
      this.context.getApplicationContext().setColorMode(colorMode);
      promptAction.showToast({ message: '主题已应用' });
    });
  }

  @Builder
  PageMap(name: string, param: Object) {
    if (name === 'detail') {
      GoodsDetail({ item: param as GoodsListItemType })
    }
  }

  build() {
    Row() {
      Navigation(this.pageStack) {
        Column() {
          TabBar()
        }
        .width(LAYOUT_WIDTH_OR_HEIGHT)
        .justifyContent(FlexAlign.Center)
      }
      .size({ width: LAYOUT_WIDTH_OR_HEIGHT, height: LAYOUT_WIDTH_OR_HEIGHT })
      .title(STORE)
      .titleMode(NavigationTitleMode.Mini)
      .menus(this.NavigationMenus)
      .navDestination(this.PageMap)
    }
    .height(LAYOUT_WIDTH_OR_HEIGHT)
    .backgroundColor($r('app.color.primaryBgColor'))
    .padding({
      top: AppStorage.get<number>('statusBarHeight')
    })
    // ====================== 帧率测试新增触摸事件绑定开始 ======================
    .onTouch((event: TouchEvent) => {
      if (event.type === TouchType.Down) {
        this.onTouchStart();
      } else if (event.type === TouchType.Move) {
        this.onTouchMove();
      } else if (event.type === TouchType.Up) {
        this.onTouchEnd();
      }
    })
    // ====================== 帧率测试新增触摸事件绑定结束 ======================
  }
}