if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface SearchView_Params {
    goodsListData?: ListDataSource;
    searchKey?: string;
    searchHistory?: string[];
    showHistory?: boolean;
    // 筛选弹窗控制器
    filterDialogController?: CustomDialogController;
}
interface FilterDialog_Params {
    controller?: CustomDialogController;
    // 筛选回调
    confirm?: (min: number, max: number, sort: SortType) => void;
    minPrice?: string;
    maxPrice?: string;
    selectedSort?: SortType;
}
import { LAYOUT_WIDTH_OR_HEIGHT, NORMAL_FONT_SIZE } from "@bundle:com.example.list_harmony/entry/ets/common/CommonConstants";
import { SortType } from "@bundle:com.example.list_harmony/entry/ets/viewmodel/ListDataSource";
import type { ListDataSource } from "@bundle:com.example.list_harmony/entry/ets/viewmodel/ListDataSource";
class FilterDialog extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.controller = undefined;
        this.confirm = () => { };
        this.__minPrice = new ObservedPropertySimplePU('', this, "minPrice");
        this.__maxPrice = new ObservedPropertySimplePU('', this, "maxPrice");
        this.__selectedSort = new ObservedPropertySimplePU(SortType.DEFAULT, this, "selectedSort");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: FilterDialog_Params) {
        if (params.controller !== undefined) {
            this.controller = params.controller;
        }
        if (params.confirm !== undefined) {
            this.confirm = params.confirm;
        }
        if (params.minPrice !== undefined) {
            this.minPrice = params.minPrice;
        }
        if (params.maxPrice !== undefined) {
            this.maxPrice = params.maxPrice;
        }
        if (params.selectedSort !== undefined) {
            this.selectedSort = params.selectedSort;
        }
    }
    updateStateVars(params: FilterDialog_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__minPrice.purgeDependencyOnElmtId(rmElmtId);
        this.__maxPrice.purgeDependencyOnElmtId(rmElmtId);
        this.__selectedSort.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__minPrice.aboutToBeDeleted();
        this.__maxPrice.aboutToBeDeleted();
        this.__selectedSort.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private controller: CustomDialogController;
    setController(ctr: CustomDialogController) {
        this.controller = ctr;
    }
    // 筛选回调
    private confirm: (min: number, max: number, sort: SortType) => void;
    private __minPrice: ObservedPropertySimplePU<string>;
    get minPrice() {
        return this.__minPrice.get();
    }
    set minPrice(newValue: string) {
        this.__minPrice.set(newValue);
    }
    private __maxPrice: ObservedPropertySimplePU<string>;
    get maxPrice() {
        return this.__maxPrice.get();
    }
    set maxPrice(newValue: string) {
        this.__maxPrice.set(newValue);
    }
    private __selectedSort: ObservedPropertySimplePU<SortType>;
    get selectedSort() {
        return this.__selectedSort.get();
    }
    set selectedSort(newValue: SortType) {
        this.__selectedSort.set(newValue);
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.backgroundColor(Color.White);
            Column.borderRadius(16);
            Column.width('80%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('筛选与排序');
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Bold);
            Text.margin({ top: 15, bottom: 15 });
            Text.width('100%');
            Text.textAlign(TextAlign.Center);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 价格区间
            Text.create('价格区间 (元)');
            // 价格区间
            Text.fontSize(14);
            // 价格区间
            Text.width('90%');
            // 价格区间
            Text.margin({ bottom: 10 });
        }, Text);
        // 价格区间
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('90%');
            Row.justifyContent(FlexAlign.Center);
            Row.margin({ bottom: 20 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ placeholder: '最低价', text: this.minPrice });
            TextInput.type(InputType.Number);
            TextInput.width('40%');
            TextInput.height(36);
            TextInput.backgroundColor('#F5F5F5');
            TextInput.onChange((value) => {
                this.minPrice = value;
            });
        }, TextInput);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('-');
            Text.margin({ left: 5, right: 5 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ placeholder: '最高价', text: this.maxPrice });
            TextInput.type(InputType.Number);
            TextInput.width('40%');
            TextInput.height(36);
            TextInput.backgroundColor('#F5F5F5');
            TextInput.onChange((value) => {
                this.maxPrice = value;
            });
        }, TextInput);
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 排序方式
            Text.create('排序方式');
            // 排序方式
            Text.fontSize(14);
            // 排序方式
            Text.width('90%');
            // 排序方式
            Text.margin({ bottom: 10 });
        }, Text);
        // 排序方式
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Flex.create({ wrap: FlexWrap.Wrap, justifyContent: FlexAlign.Start });
            Flex.width('90%');
            Flex.margin({ bottom: 20 });
        }, Flex);
        this.SortButton.bind(this)('综合', SortType.DEFAULT);
        this.SortButton.bind(this)('销量优先', SortType.SALES);
        this.SortButton.bind(this)('价格低→高', SortType.PRICE_ASC);
        this.SortButton.bind(this)('价格高→低', SortType.PRICE_DESC);
        Flex.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 底部按钮
            Row.create();
            // 底部按钮
            Row.width('90%');
            // 底部按钮
            Row.margin({ bottom: 15 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('重置');
            Button.type(ButtonType.Normal);
            Button.backgroundColor('#F5F5F5');
            Button.fontColor('#333333');
            Button.width('40%');
            Button.height(40);
            Button.borderRadius(20);
            Button.onClick(() => {
                this.minPrice = '';
                this.maxPrice = '';
                this.selectedSort = SortType.DEFAULT;
            });
        }, Button);
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('确认');
            Button.type(ButtonType.Normal);
            Button.backgroundColor('#FF4500');
            Button.fontColor(Color.White);
            Button.width('40%');
            Button.height(40);
            Button.borderRadius(20);
            Button.onClick(() => {
                // 简单的输入转换
                const min = this.minPrice ? parseFloat(this.minPrice) : 0;
                const max = this.maxPrice ? parseFloat(this.maxPrice) : Number.MAX_VALUE;
                this.confirm(min, max, this.selectedSort);
                this.controller.close();
            });
        }, Button);
        Button.pop();
        // 底部按钮
        Row.pop();
        Column.pop();
    }
    SortButton(text: string, type: SortType, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(text);
            Text.fontSize(12);
            Text.fontColor(this.selectedSort === type ? '#FF4500' : '#333333');
            Text.backgroundColor(this.selectedSort === type ? '#FFF0E6' : '#F5F5F5');
            Text.border({ width: 1, color: this.selectedSort === type ? '#FF4500' : 'transparent' });
            Text.padding({ left: 12, right: 12, top: 6, bottom: 6 });
            Text.borderRadius(14);
            Text.margin({ right: 10, bottom: 10 });
            Text.onClick(() => {
                this.selectedSort = type;
            });
        }, Text);
        Text.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}
export default class SearchView extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__goodsListData = this.initializeConsume("goodsListData", "goodsListData");
        this.__searchKey = new ObservedPropertySimplePU('', this, "searchKey");
        this.__searchHistory = new ObservedPropertyObjectPU([], this, "searchHistory");
        this.__showHistory = new ObservedPropertySimplePU(false, this, "showHistory");
        this.filterDialogController = new CustomDialogController({
            builder: () => {
                let jsDialog = new FilterDialog(this, {
                    confirm: (min: number, max: number, sort: SortType) => {
                        this.onFilterConfirm(min, max, sort);
                    }
                }, undefined, -1, () => { }, { page: "entry/src/main/ets/view/SearchView.ets", line: 136, col: 14 });
                jsDialog.setController(this.
                // 筛选弹窗控制器
                filterDialogController);
                ViewPU.create(jsDialog);
                let paramsLambda = () => {
                    return {
                        confirm: (min: number, max: number, sort: SortType) => {
                            this.onFilterConfirm(min, max, sort);
                        }
                    };
                };
                jsDialog.paramsGenerator_ = paramsLambda;
            },
            alignment: DialogAlignment.Center,
            customStyle: true
        }, this);
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: SearchView_Params) {
        if (params.searchKey !== undefined) {
            this.searchKey = params.searchKey;
        }
        if (params.searchHistory !== undefined) {
            this.searchHistory = params.searchHistory;
        }
        if (params.showHistory !== undefined) {
            this.showHistory = params.showHistory;
        }
        if (params.filterDialogController !== undefined) {
            this.filterDialogController = params.filterDialogController;
        }
    }
    updateStateVars(params: SearchView_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__goodsListData.purgeDependencyOnElmtId(rmElmtId);
        this.__searchKey.purgeDependencyOnElmtId(rmElmtId);
        this.__searchHistory.purgeDependencyOnElmtId(rmElmtId);
        this.__showHistory.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__goodsListData.aboutToBeDeleted();
        this.__searchKey.aboutToBeDeleted();
        this.__searchHistory.aboutToBeDeleted();
        this.__showHistory.aboutToBeDeleted();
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
    private __searchKey: ObservedPropertySimplePU<string>;
    get searchKey() {
        return this.__searchKey.get();
    }
    set searchKey(newValue: string) {
        this.__searchKey.set(newValue);
    }
    private __searchHistory: ObservedPropertyObjectPU<string[]>; // 搜索历史记录
    get searchHistory() {
        return this.__searchHistory.get();
    }
    set searchHistory(newValue: string[]) {
        this.__searchHistory.set(newValue);
    }
    private __showHistory: ObservedPropertySimplePU<boolean>; // 是否显示历史记录
    get showHistory() {
        return this.__showHistory.get();
    }
    set showHistory(newValue: boolean) {
        this.__showHistory.set(newValue);
    }
    // 筛选弹窗控制器
    private filterDialogController: CustomDialogController;
    onFilterConfirm(min: number, max: number, sort: SortType) {
        this.goodsListData.advancedFilter(min, max, sort);
    }
    aboutToAppear() {
        // 从AppStorage读取搜索历史
        const history = AppStorage.get<string[]>('searchHistory');
        if (history) {
            this.searchHistory = history;
        }
    }
    // 保存搜索记录
    saveHistory(keyword: string) {
        if (!keyword || keyword.trim() === '')
            return;
        // 移除重复项
        this.searchHistory = this.searchHistory.filter(item => item !== keyword);
        // 添加到开头
        this.searchHistory.unshift(keyword);
        // 只保留最近5条
        if (this.searchHistory.length > 5) {
            this.searchHistory = this.searchHistory.slice(0, 5);
        }
        // 保存到AppStorage
        AppStorage.setOrCreate('searchHistory', [...this.searchHistory]);
    }
    // 清空历史记录
    clearHistory() {
        this.searchHistory = [];
        AppStorage.setOrCreate('searchHistory', []);
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width(LAYOUT_WIDTH_OR_HEIGHT);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 搜索框区域
            Row.create();
            // 搜索框区域
            Row.width(LAYOUT_WIDTH_OR_HEIGHT);
            // 搜索框区域
            Row.padding({ left: 10, right: 10, top: 10, bottom: 5 });
            // 搜索框区域
            Row.justifyContent(FlexAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 搜索输入框
            Search.create({ value: this.searchKey, placeholder: 'Search...' });
            // 搜索输入框
            Search.layoutWeight(1);
            // 搜索输入框
            Search.height(36);
            // 搜索输入框
            Search.backgroundColor({ "id": 16777251, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
            // 搜索输入框
            Search.placeholderColor({ "id": 16777253, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
            // 搜索输入框
            Search.placeholderFont({ size: NORMAL_FONT_SIZE });
            // 搜索输入框
            Search.textFont({ size: NORMAL_FONT_SIZE });
            // 搜索输入框
            Search.onFocus(() => {
                this.showHistory = true;
            });
            // 搜索输入框
            Search.onChange((value: string) => {
                this.searchKey = value;
                // 简单输入时只做关键词过滤，保持其他高级选项（如果做了状态保留更好，这里简化为只过滤关键词）
                this.goodsListData.filter(value);
            });
            // 搜索输入框
            Search.onSubmit((value: string) => {
                this.saveHistory(value);
                this.goodsListData.filter(value);
                this.showHistory = false;
            });
        }, Search);
        // 搜索输入框
        Search.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 筛选按钮
            Column.create();
            // 筛选按钮
            Column.width(40);
            // 筛选按钮
            Column.justifyContent(FlexAlign.Center);
            // 筛选按钮
            Column.alignItems(HorizontalAlign.Center);
            // 筛选按钮
            Column.margin({ left: 10 });
            // 筛选按钮
            Column.onClick(() => {
                this.filterDialogController.open();
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 使用文本或简单图标代替
            Text.create('筛选');
            // 使用文本或简单图标代替
            Text.fontSize(12);
            // 使用文本或简单图标代替
            Text.fontColor('#333333');
        }, Text);
        // 使用文本或简单图标代替
        Text.pop();
        // 筛选按钮
        Column.pop();
        // 搜索框区域
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 搜索历史记录
            if (this.showHistory && this.searchHistory.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width(LAYOUT_WIDTH_OR_HEIGHT);
                        Column.alignItems(HorizontalAlign.Center);
                        Column.backgroundColor({ "id": 16777249, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                        Column.padding({ bottom: 10 });
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 标题栏
                        Row.create();
                        // 标题栏
                        Row.width('90%');
                        // 标题栏
                        Row.padding({ top: 5, bottom: 5 });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('搜索历史');
                        Text.fontSize(14);
                        Text.fontColor({ "id": 16777253, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Blank.create();
                    }, Blank);
                    Blank.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('清空');
                        Text.fontSize(12);
                        Text.fontColor({ "id": 16777253, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                        Text.onClick(() => {
                            this.clearHistory();
                        });
                    }, Text);
                    Text.pop();
                    // 标题栏
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 历史记录标签
                        Flex.create({ wrap: FlexWrap.Wrap });
                        // 历史记录标签
                        Flex.width('90%');
                    }, Flex);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const item = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(item);
                                Text.fontSize(12);
                                Text.fontColor({ "id": 16777252, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                                Text.backgroundColor({ "id": 16777251, "type": 10001, params: [], "bundleName": "com.example.list_harmony", "moduleName": "entry" });
                                Text.padding({ left: 12, right: 12, top: 6, bottom: 6 });
                                Text.borderRadius(15);
                                Text.margin({ right: 8, bottom: 8 });
                                Text.onClick(() => {
                                    this.searchKey = item;
                                    this.goodsListData.filter(item);
                                    this.showHistory = false;
                                });
                            }, Text);
                            Text.pop();
                        };
                        this.forEachUpdateFunction(elmtId, this.searchHistory, forEachItemGenFunction);
                    }, ForEach);
                    ForEach.pop();
                    // 历史记录标签
                    Flex.pop();
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}
