if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface SwipeCartAction_Params {
    quantity?: number;
    item?: GoodsListItemType | null;
}
interface GoodsList_Params {
    goodsListData?: ListDataSource;
    pageStack?: NavPathStack;
    startTouchOffsetY?: number;
    endTouchOffsetY?: number;
}
import * as commonConst from "@bundle:com.example.list_harmony/entry/ets/common/CommonConstants";
import type { GoodsListItemType } from '../viewmodel/InitialData';
import type { ListDataSource } from '../viewmodel/ListDataSource';
import { CartModel } from "@bundle:com.example.list_harmony/entry/ets/viewmodel/CartModel";
import promptAction from "@ohos:promptAction";
export default class GoodsList extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__goodsListData = this.initializeConsume("goodsListData", "goodsListData");
        this.__pageStack = this.initializeConsume('pageStack', "pageStack");
        this.startTouchOffsetY = 0;
        this.endTouchOffsetY = 0;
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: GoodsList_Params) {
        if (params.startTouchOffsetY !== undefined) {
            this.startTouchOffsetY = params.startTouchOffsetY;
        }
        if (params.endTouchOffsetY !== undefined) {
            this.endTouchOffsetY = params.endTouchOffsetY;
        }
    }
    updateStateVars(params: GoodsList_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__goodsListData.purgeDependencyOnElmtId(rmElmtId);
        this.__pageStack.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__goodsListData.aboutToBeDeleted();
        this.__pageStack.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __goodsListData: ObservedPropertyAbstractPU<ListDataSource>; //从TabBar接收数据源
    get goodsListData() {
        return this.__goodsListData.get();
    }
    set goodsListData(newValue: ListDataSource) {
        this.__goodsListData.set(newValue);
    }
    private __pageStack: ObservedPropertyAbstractPU<NavPathStack>; //从ListIndex接收导航栈
    get pageStack() {
        return this.__pageStack.get();
    }
    set pageStack(newValue: NavPathStack) {
        this.__pageStack.set(newValue);
    }
    private startTouchOffsetY: number;
    private endTouchOffsetY: number;
    SwipeActionEnd(item: GoodsListItemType, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.padding(10);
            Row.justifyContent(FlexAlign.SpaceEvenly);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithChild({ type: ButtonType.Circle, stateEffect: true });
            Button.width(40);
            Button.height(40);
            Button.backgroundColor({ "id": 16777238, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
            Button.onClick(() => {
                promptAction.showToast({ message: '已删除 ' + item.goodsName });
                // Logic to delete item would go here
            });
        }, Button);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create({ "id": 16777246, "type": 20000, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
            Image.width(20);
            Image.height(20);
        }, Image);
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithChild({ type: ButtonType.Circle, stateEffect: true });
            Button.width(40);
            Button.height(40);
            Button.margin({ left: 10 });
            Button.backgroundColor('#FFDD00');
            Button.onClick(() => {
                promptAction.showToast({ message: '已收藏' });
            });
        }, Button);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('收藏');
            Text.fontColor(Color.White);
            Text.fontSize(12);
        }, Text);
        Text.pop();
        Button.pop();
        Row.pop();
    }
    SwipeActionStart(item: GoodsListItemType, parent = null) {
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new SwipeCartAction(this, { item: item }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/view/GoodsListComponent.ets", line: 67, col: 5 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            item: item
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {});
                }
            }, { name: "SwipeCartAction" });
        }
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.justifyContent(FlexAlign.Center);
            Row.width(commonConst.LAYOUT_WIDTH_OR_HEIGHT);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            List.create({ space: commonConst.LIST_ITEM_SPACE });
            List.width(commonConst.GOODS_LIST_WIDTH);
        }, List);
        {
            const __lazyForEachItemGenFunction = _item => {
                const item = _item;
                {
                    const itemCreation2 = (elmtId, isInitialRender) => {
                        ListItem.create(() => { }, false);
                        ListItem.swipeAction({
                            start: this.SwipeActionStart.bind(this, item),
                            end: this.SwipeActionEnd.bind(this, item) //右滑显示end组件
                        });
                        ListItem.onTouch((event?: TouchEvent) => {
                            // ... existing touch logic for lazy load ...
                            if (event === undefined)
                                return;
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
                        });
                    };
                    const observedDeepRender = () => {
                        this.observeComponentCreation2(itemCreation2, ListItem);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            // ... (Content Row) ...
                            Row.create();
                            // ... (Content Row) ...
                            Row.justifyContent(FlexAlign.SpaceBetween);
                            // ... (Content Row) ...
                            Row.height(commonConst.GOODS_LIST_HEIGHT);
                            // ... (Content Row) ...
                            Row.width(commonConst.LAYOUT_WIDTH_OR_HEIGHT);
                            // ... (Content Row) ...
                            Row.backgroundColor({ "id": 16777249, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                            // ... (Content Row) ...
                            Row.borderRadius(12);
                        }, Row);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Column.create();
                            Column.width(commonConst.GOODS_IMAGE_WIDTH);
                            Column.height(commonConst.LAYOUT_WIDTH_OR_HEIGHT);
                            Column.onClick(() => {
                                this.pageStack.pushPath({ name: 'detail', param: item });
                            });
                        }, Column);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Image.create(item?.goodsImg);
                            Image.width(commonConst.LAYOUT_WIDTH_OR_HEIGHT);
                            Image.height(commonConst.LAYOUT_WIDTH_OR_HEIGHT);
                            Image.draggable(false);
                            Image.geometryTransition(item.id);
                            Image.clip(true);
                        }, Image);
                        Column.pop();
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Column.create();
                            Column.padding(commonConst.GOODS_LIST_PADDING);
                            Column.width(commonConst.GOODS_FONT_WIDTH);
                            Column.height(commonConst.LAYOUT_WIDTH_OR_HEIGHT);
                            Column.justifyContent(FlexAlign.SpaceBetween);
                        }, Column);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create(item?.title);
                            Text.fontSize(commonConst.NORMAL_FONT_SIZE);
                            Text.maxLines(2);
                            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                        }, Text);
                        Text.pop();
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create(item?.advertisingLanguage);
                            Text.fontColor({ "id": 16777239, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                            Text.fontSize(commonConst.GOODS_EVALUATE_FONT_SIZE);
                            Text.margin({ right: commonConst.MARGIN_RIGHT });
                        }, Text);
                        Text.pop();
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Row.create();
                            Row.justifyContent(FlexAlign.SpaceAround);
                            Row.width(commonConst.GOODS_LIST_WIDTH);
                        }, Row);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create(item?.reviewCount + '条评价 ' + item?.positiveRate + '%好评');
                            Text.fontSize(commonConst.GOODS_EVALUATE_FONT_SIZE);
                            Text.fontColor({ "id": 16777237, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                            Text.width(commonConst.EVALUATE_WIDTH);
                        }, Text);
                        Text.pop();
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create('¥' + (item?.priceVal || 0));
                            Text.fontSize(commonConst.NORMAL_FONT_SIZE);
                            Text.fontColor({ "id": 16777238, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                        }, Text);
                        Text.pop();
                        Row.pop();
                        Column.pop();
                        // ... (Content Row) ...
                        Row.pop();
                        ListItem.pop();
                    };
                    observedDeepRender();
                }
            };
            const __lazyForEachItemIdFunc = (item: GoodsListItemType) => item.id;
            LazyForEach.create("1", this, this.goodsListData, __lazyForEachItemGenFunction, __lazyForEachItemIdFunc);
            //懒加载渲染
            LazyForEach.pop();
        }
        List.pop();
        Row.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}
class SwipeCartAction extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__quantity = new ObservedPropertySimplePU(1, this, "quantity");
        this.item = null;
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: SwipeCartAction_Params) {
        if (params.quantity !== undefined) {
            this.quantity = params.quantity;
        }
        if (params.item !== undefined) {
            this.item = params.item;
        }
    }
    updateStateVars(params: SwipeCartAction_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__quantity.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__quantity.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __quantity: ObservedPropertySimplePU<number>;
    get quantity() {
        return this.__quantity.get();
    }
    set quantity(newValue: number) {
        this.__quantity.set(newValue);
    }
    private item: GoodsListItemType | null;
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.height('100%');
            Column.padding({ left: 10, right: 10 });
            Column.justifyContent(FlexAlign.Center);
            Column.backgroundColor('#FFFFFF');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 数量选择器
            Row.create();
            // 数量选择器
            Row.justifyContent(FlexAlign.Center);
            // 数量选择器
            Row.margin({ bottom: 8 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('-');
            Button.type(ButtonType.Circle);
            Button.width(28);
            Button.height(28);
            Button.fontSize(16);
            Button.fontColor(this.quantity <= 1 ? '#999999' : '#333333');
            Button.backgroundColor('#F0F0F0');
            Button.onClick(() => {
                if (this.quantity > 1) {
                    this.quantity -= 1;
                }
            });
        }, Button);
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.quantity.toString());
            Text.fontSize(14);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor('#333333');
            Text.width(30);
            Text.textAlign(TextAlign.Center);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('+');
            Button.type(ButtonType.Circle);
            Button.width(28);
            Button.height(28);
            Button.fontSize(16);
            Button.fontColor('#333333');
            Button.backgroundColor('#F0F0F0');
            Button.onClick(() => {
                if (this.quantity < 99) {
                    this.quantity += 1;
                }
            });
        }, Button);
        Button.pop();
        // 数量选择器
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 加入购物车按钮
            Button.createWithLabel('加入购物车');
            // 加入购物车按钮
            Button.type(ButtonType.Normal);
            // 加入购物车按钮
            Button.width(100);
            // 加入购物车按钮
            Button.height(36);
            // 加入购物车按钮
            Button.fontSize(13);
            // 加入购物车按钮
            Button.fontColor(Color.White);
            // 加入购物车按钮
            Button.backgroundColor('#007DFF');
            // 加入购物车按钮
            Button.borderRadius(18);
            // 加入购物车按钮
            Button.onClick(() => {
                if (this.item) {
                    CartModel.addToCart(this.item, this.quantity);
                    promptAction.showToast({ message: '已加入购物车 x' + this.quantity });
                    this.quantity = 1; // 重置数量
                }
            });
        }, Button);
        // 加入购物车按钮
        Button.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}
