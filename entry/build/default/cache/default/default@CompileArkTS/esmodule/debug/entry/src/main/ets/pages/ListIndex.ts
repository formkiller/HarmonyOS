if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface ListIndex_Params {
    context?;
    pageStack?: NavPathStack;
    scrollCount?: number;
    startTime?: number;
    isScrolling?: boolean;
    lastMoveTime?: number;
}
import TabBar from "@bundle:com.example.list_harmony/entry/ets/view/TabBarsComponent";
import { LAYOUT_WIDTH_OR_HEIGHT, STORE } from "@bundle:com.example.list_harmony/entry/ets/common/CommonConstants";
import promptAction from "@ohos:promptAction";
import ConfigurationConstant from "@ohos:app.ability.ConfigurationConstant";
import type common from "@ohos:app.ability.common";
import GoodsDetail from "@bundle:com.example.list_harmony/entry/ets/view/GoodsDetail";
import type { GoodsListItemType } from '../viewmodel/InitialData';
class ListIndex extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.context = getContext(this) as common.UIAbilityContext;
        this.__pageStack = new ObservedPropertyObjectPU(new NavPathStack(), this, "pageStack");
        this.addProvidedVar("pageStack", this.__pageStack, false);
        this.__scrollCount = new ObservedPropertySimplePU(0, this, "scrollCount");
        this.startTime = 0;
        this.isScrolling = false;
        this.lastMoveTime = 0;
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: ListIndex_Params) {
        if (params.context !== undefined) {
            this.context = params.context;
        }
        if (params.pageStack !== undefined) {
            this.pageStack = params.pageStack;
        }
        if (params.scrollCount !== undefined) {
            this.scrollCount = params.scrollCount;
        }
        if (params.startTime !== undefined) {
            this.startTime = params.startTime;
        }
        if (params.isScrolling !== undefined) {
            this.isScrolling = params.isScrolling;
        }
        if (params.lastMoveTime !== undefined) {
            this.lastMoveTime = params.lastMoveTime;
        }
    }
    updateStateVars(params: ListIndex_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__pageStack.purgeDependencyOnElmtId(rmElmtId);
        this.__scrollCount.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__pageStack.aboutToBeDeleted();
        this.__scrollCount.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private context;
    private __pageStack: ObservedPropertyObjectPU<NavPathStack>;
    get pageStack() {
        return this.__pageStack.get();
    }
    set pageStack(newValue: NavPathStack) {
        this.__pageStack.set(newValue);
    }
    // ====================== 帧率测试新增状态变量开始 ======================
    private __scrollCount: ObservedPropertySimplePU<number>; // 滑动事件触发次数
    get scrollCount() {
        return this.__scrollCount.get();
    }
    set scrollCount(newValue: number) {
        this.__scrollCount.set(newValue);
    }
    private startTime: number; // 滑动开始时间戳
    private isScrolling: boolean; // 是否正在滑动
    private lastMoveTime: number; // 上次移动时间，用于去抖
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
            }
            else {
                console.info(`[帧率测试] ✗ 未达到目标帧率 (<40 FPS)`);
            }
        }
        else {
            console.info(`[帧率测试] 滑动时间过短，忽略本次测量`);
        }
        // 重置状态
        this.scrollCount = 0;
    }
    // ====================== 帧率测试新增方法结束 ======================
    NavigationMenus(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // ... (keep existing menus) ...
            Row.create();
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('主题');
            Text.fontSize(16);
            Text.fontColor({ "id": 16777252, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
            Text.onClick(() => {
                this.showThemeDialog();
            });
        }, Text);
        Text.pop();
        // ... (keep existing menus) ...
        Row.pop();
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
            if (err)
                return;
            let colorMode = ConfigurationConstant.ColorMode.COLOR_MODE_NOT_SET;
            if (data.index === 0) {
                colorMode = ConfigurationConstant.ColorMode.COLOR_MODE_LIGHT;
            }
            else if (data.index === 1) {
                colorMode = ConfigurationConstant.ColorMode.COLOR_MODE_DARK;
            }
            this.context.getApplicationContext().setColorMode(colorMode);
            promptAction.showToast({ message: '主题已应用' });
        });
    }
    PageMap(name: string, param: Object, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (name === 'detail') {
                this.ifElseBranchUpdateFunction(0, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new GoodsDetail(this, { item: param as GoodsListItemType }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/ListIndex.ets", line: 144, col: 7 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        item: param as GoodsListItemType
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {});
                            }
                        }, { name: "GoodsDetail" });
                    }
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.height(LAYOUT_WIDTH_OR_HEIGHT);
            Row.backgroundColor({ "id": 16777240, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
            Row.padding({
                top: AppStorage.get<number>('statusBarHeight')
            });
            Row.onTouch((event: TouchEvent) => {
                if (event.type === TouchType.Down) {
                    this.onTouchStart();
                }
                else if (event.type === TouchType.Move) {
                    this.onTouchMove();
                }
                else if (event.type === TouchType.Up) {
                    this.onTouchEnd();
                }
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Navigation.create(this.pageStack, { moduleName: "entry", pagePath: "entry/src/main/ets/pages/ListIndex", isUserCreateStack: true });
            Navigation.size({ width: LAYOUT_WIDTH_OR_HEIGHT, height: LAYOUT_WIDTH_OR_HEIGHT });
            Navigation.title(STORE);
            Navigation.titleMode(NavigationTitleMode.Mini);
            Navigation.menus({ builder: this.NavigationMenus.bind(this) });
            Navigation.navDestination({ builder: this.PageMap.bind(this) });
        }, Navigation);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width(LAYOUT_WIDTH_OR_HEIGHT);
            Column.justifyContent(FlexAlign.Center);
        }, Column);
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new TabBar(this, {}, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/ListIndex.ets", line: 152, col: 11 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {};
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {});
                }
            }, { name: "TabBar" });
        }
        Column.pop();
        Navigation.pop();
        Row.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    static getEntryName(): string {
        return "ListIndex";
    }
}
registerNamedRoute(() => new ListIndex(undefined, {}), "", { bundleName: "com.example.list_harmony", moduleName: "entry", pagePath: "pages/ListIndex", pageFullPath: "entry/src/main/ets/pages/ListIndex", integratedHsp: "false", moduleType: "followWithHap" });
