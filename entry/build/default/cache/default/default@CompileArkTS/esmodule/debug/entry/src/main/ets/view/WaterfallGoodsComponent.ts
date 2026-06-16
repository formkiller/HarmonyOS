if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface WaterfallGoods_Params {
    goodsListData?: ListDataSource;
    pageStack?: NavPathStack;
    isNoMoreData?: boolean;
    listener?: DataChangeListener;
    scroller?: Scroller;
}
import type { GoodsListItemType } from '../viewmodel/InitialData';
import type { ListDataSource } from '../viewmodel/ListDataSource';
import { MAX_DATA_LENGTH, NORMAL_FONT_SIZE } from "@bundle:com.example.list_harmony/entry/ets/common/CommonConstants";
export default class WaterfallGoods extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__goodsListData = this.initializeConsume("goodsListData", "goodsListData");
        this.__pageStack = this.initializeConsume('pageStack', "pageStack");
        this.__isNoMoreData = new ObservedPropertySimplePU(false, this, "isNoMoreData");
        this.listener = {
            onDataReloaded: () => { this.checkMoreData(); },
            onDataAdd: (index: number) => { this.checkMoreData(); },
            onDataChange: (index: number) => { this.checkMoreData(); },
            onDataDelete: (index: number) => { this.checkMoreData(); },
            onDataMove: (from: number, to: number) => { this.checkMoreData(); },
            // Implement standard interface methods required by the compiler
            onDataAdded: (index: number) => { this.checkMoreData(); },
            onDataDeleted: (index: number) => { this.checkMoreData(); },
            onDataChanged: (index: number) => { this.checkMoreData(); },
            onDataMoved: (from: number, to: number) => { this.checkMoreData(); },
            onDatasetChange: (dataOperations: DataOperation[]) => { this.checkMoreData(); }
        };
        this.scroller = new Scroller();
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: WaterfallGoods_Params) {
        if (params.isNoMoreData !== undefined) {
            this.isNoMoreData = params.isNoMoreData;
        }
        if (params.listener !== undefined) {
            this.listener = params.listener;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
    }
    updateStateVars(params: WaterfallGoods_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__goodsListData.purgeDependencyOnElmtId(rmElmtId);
        this.__pageStack.purgeDependencyOnElmtId(rmElmtId);
        this.__isNoMoreData.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__goodsListData.aboutToBeDeleted();
        this.__pageStack.aboutToBeDeleted();
        this.__isNoMoreData.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __goodsListData: ObservedPropertyAbstractPU<ListDataSource>;
    get goodsListData() {
        return this.__goodsListData.get();
    }
    set goodsListData(newValue: ListDataSource) {
        this.__goodsListData.set(newValue);
    }
    private __pageStack: ObservedPropertyAbstractPU<NavPathStack>;
    get pageStack() {
        return this.__pageStack.get();
    }
    set pageStack(newValue: NavPathStack) {
        this.__pageStack.set(newValue);
    }
    private __isNoMoreData: ObservedPropertySimplePU<boolean>;
    get isNoMoreData() {
        return this.__isNoMoreData.get();
    }
    set isNoMoreData(newValue: boolean) {
        this.__isNoMoreData.set(newValue);
    }
    footer(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.justifyContent(FlexAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.isNoMoreData) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create({ "id": 16777235, "type": 10003, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                        Text.fontSize(NORMAL_FONT_SIZE);
                        Text.fontColor('#999999');
                        Text.margin({ top: 10, bottom: 20 });
                    }, Text);
                    Text.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        Row.pop();
    }
    private listener: DataChangeListener;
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
        }
        else if (count >= 1000) {
            return Math.floor(count / 1000) + '000+人付款';
        }
        return count + '人付款';
    }
    // Scroller 控制器
    private scroller: Scroller;
    ProductCard(item: GoodsListItemType, index: number, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.backgroundColor(Color.White);
            Column.borderRadius(12);
            Column.shadow({ radius: 5, color: 'rgba(0,0,0,0.06)', offsetY: 2 });
            Column.clip(false);
            Column.onClick(() => {
                this.pageStack.pushPath({ name: 'detail', param: item });
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 商品图片 - 宽度100%，高度由比例决定
            Image.create(item?.goodsImg);
            // 商品图片 - 宽度100%，高度由比例决定
            Image.width('100%');
            // 商品图片 - 宽度100%，高度由比例决定
            Image.aspectRatio(item?.aspectRatio || 1);
            // 商品图片 - 宽度100%，高度由比例决定
            Image.objectFit(ImageFit.Cover);
            // 商品图片 - 宽度100%，高度由比例决定
            Image.borderRadius({ topLeft: 12, topRight: 12 });
            // 商品图片 - 宽度100%，高度由比例决定
            Image.draggable(false);
            // 商品图片 - 宽度100%，高度由比例决定
            Image.backgroundColor('#F5F5F5');
        }, Image);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 商品信息区域
            Column.create();
            // 商品信息区域
            Column.width('100%');
            // 商品信息区域
            Column.padding(10);
            // 商品信息区域
            Column.backgroundColor(Color.White);
            // 商品信息区域
            Column.borderRadius({ bottomLeft: 12, bottomRight: 12 });
            // 商品信息区域
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 商品标题 - 最多两行，深灰
            Text.create(item?.title);
            // 商品标题 - 最多两行，深灰
            Text.fontSize(14);
            // 商品标题 - 最多两行，深灰
            Text.fontColor('#333333');
            // 商品标题 - 最多两行，深灰
            Text.fontWeight(FontWeight.Medium);
            // 商品标题 - 最多两行，深灰
            Text.maxLines(2);
            // 商品标题 - 最多两行，深灰
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            // 商品标题 - 最多两行，深灰
            Text.lineHeight(20);
            // 商品标题 - 最多两行，深灰
            Text.margin({ bottom: 8 });
        }, Text);
        // 商品标题 - 最多两行，深灰
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 价格与标签区域
            Row.create();
            // 价格与标签区域
            Row.width('100%');
            // 价格与标签区域
            Row.alignItems(VerticalAlign.Bottom);
            // 价格与标签区域
            Row.margin({ bottom: 4 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 价格
            Row.create();
            // 价格
            Row.alignItems(VerticalAlign.Bottom);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('¥');
            Text.fontSize(12);
            Text.fontColor('#FF4500');
            Text.fontWeight(FontWeight.Bold);
            Text.baselineOffset(-2);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(item?.priceVal?.toString() || '0');
            Text.fontSize(18);
            Text.fontColor('#FF4500');
            Text.fontWeight(FontWeight.Bold);
        }, Text);
        Text.pop();
        // 价格
        Row.pop();
        // 价格与标签区域
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 底部辅助信息：销量
            Text.create(this.formatSales(item?.reviewCount || 0));
            // 底部辅助信息：销量
            Text.fontSize(11);
            // 底部辅助信息：销量
            Text.fontColor('#999999');
        }, Text);
        // 底部辅助信息：销量
        Text.pop();
        // 商品信息区域
        Column.pop();
        Column.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.BottomEnd });
            Stack.width('100%');
            Stack.backgroundColor('#F5F5F5');
            Stack.layoutWeight(1);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            WaterFlow.create({ scroller: this.scroller, footer: this.footer.bind(this) });
            WaterFlow.columnsTemplate('1fr 1fr');
            WaterFlow.columnsGap(10);
            WaterFlow.rowsGap(10);
            WaterFlow.padding({ left: 10, right: 10, bottom: 20 });
            WaterFlow.width('100%');
            WaterFlow.height('100%');
            WaterFlow.backgroundColor('#F5F5F5');
            WaterFlow.cachedCount(2);
            WaterFlow.scrollBar(BarState.Off);
            WaterFlow.edgeEffect(EdgeEffect.Spring);
            WaterFlow.onReachEnd(() => {
                this.goodsListData.pushData();
            });
        }, WaterFlow);
        {
            const __lazyForEachItemGenFunction = (_item, index: number) => {
                const item = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    FlowItem.create();
                    FlowItem.width('100%');
                }, FlowItem);
                this.ProductCard.bind(this)(item, index);
                FlowItem.pop();
            };
            const __lazyForEachItemIdFunc = (item: GoodsListItemType) => item.id;
            LazyForEach.create("1", this, this.goodsListData, __lazyForEachItemGenFunction, __lazyForEachItemIdFunc);
            LazyForEach.pop();
        }
        WaterFlow.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 回到顶部按钮
            Button.createWithChild({ type: ButtonType.Circle, stateEffect: true });
            // 回到顶部按钮
            Button.width(40);
            // 回到顶部按钮
            Button.height(40);
            // 回到顶部按钮
            Button.backgroundColor('rgba(255,255,255,0.9)');
            // 回到顶部按钮
            Button.shadow({ radius: 4, color: 'rgba(0,0,0,0.15)', offsetY: 2 });
            // 回到顶部按钮
            Button.margin({ right: 16, bottom: 30 });
            // 回到顶部按钮
            Button.onClick(() => {
                this.scroller.scrollTo({ xOffset: 0, yOffset: 0, animation: { duration: 300 } });
            });
        }, Button);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.justifyContent(FlexAlign.Center);
            Column.alignItems(HorizontalAlign.Center);
            Column.width('100%');
            Column.height('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('TOP');
            Text.fontSize(10);
            Text.fontColor('#666666');
            Text.fontWeight(FontWeight.Bold);
        }, Text);
        Text.pop();
        Column.pop();
        // 回到顶部按钮
        Button.pop();
        Stack.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}
