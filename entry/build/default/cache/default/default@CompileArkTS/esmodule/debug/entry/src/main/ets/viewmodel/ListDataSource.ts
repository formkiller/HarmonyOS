import { goodsInitialList, GoodsListItemType } from "@bundle:com.example.list_harmony/entry/ets/viewmodel/InitialData";
import type { GoodsCategory } from "@bundle:com.example.list_harmony/entry/ets/viewmodel/InitialData";
import { MAGNIFICATION, MAX_DATA_LENGTH } from "@bundle:com.example.list_harmony/entry/ets/common/CommonConstants";
/**
 * create a List range
 */
const createListRange = (): GoodsListItemType[] => {
    let result = new Array<GoodsListItemType>();
    for (let i = 0; i < MAGNIFICATION; i++) {
        result = result.concat(goodsInitialList);
    }
    return result;
};
/**
 * LazyLoad Class
 */
class BasicDataSource implements IDataSource {
    private listeners: DataChangeListener[] = []; //监听器数组
    public totalCount(): number {
        return 0;
    }
    public getData(index: number): GoodsListItemType | undefined {
        return undefined;
    }
    registerDataChangeListener(listener: DataChangeListener): void {
        if (this.listeners.indexOf(listener) < 0) {
            this.listeners.push(listener);
        }
    }
    unregisterDataChangeListener(listener: DataChangeListener): void {
        const position = this.listeners.indexOf(listener);
        if (position >= 0) {
            this.listeners.splice(position, 1);
        }
    }
    notifyDataReload(): void {
        this.listeners.forEach((listener: DataChangeListener) => {
            listener.onDataReloaded();
        });
    }
    notifyDataAdd(index: number): void {
        this.listeners.forEach((listener: DataChangeListener) => {
            listener.onDataAdd(index);
        });
    }
    notifyDataChange(index: number): void {
        this.listeners.forEach((listener: DataChangeListener) => {
            listener.onDataChange(index);
        });
    }
    notifyDataDelete(index: number): void {
        this.listeners.forEach((listener: DataChangeListener) => {
            listener.onDataDelete(index);
        });
    }
    notifyDataMove(from: number, to: number): void {
        this.listeners.forEach((listener: DataChangeListener) => {
            listener.onDataMove(from, to);
        });
    }
}
// 排序类型枚举
export enum SortType {
    DEFAULT = 0,
    PRICE_ASC = 1,
    PRICE_DESC = 2,
    SALES = 3 // 销量优先
}
//商品数据源类
export class ListDataSource extends BasicDataSource {
    private listData = createListRange(); //商品数组
    private originalData = createListRange();
    private currentCategory: GoodsCategory | null = null; // 当前分类
    private currentKeyword: string = ''; // 当前搜索词
    private currentSortType: SortType = SortType.DEFAULT; // 当前排序
    private currentMinPrice: number = 0; // 最低价
    private currentMaxPrice: number = Number.MAX_VALUE; // 最高价
    //LazyForEach 调用这个方法获取可见区域总数
    public totalCount(): number {
        return this.listData.length;
    }
    // LazyForEach按需调用这个方法获取单个商品
    public getData(index: number): GoodsListItemType {
        if (index < 0 || index >= this.listData.length) {
            return this.listData[0]; // 防御性返回
        }
        return this.listData[index];
    }
    //加载更多，返回是否成功加载（根据当前分类加载）
    public pushData(): boolean {
        if (this.listData.length < MAX_DATA_LENGTH) {
            // 这里的逻辑需要根据搜索条件来加载，现在的模拟数据比较简单，
            // 实际上应该请求后端带参数的接口。
            // 为简单起见，我们追加数据后再次执行一次本地筛选
            let dataToAdd = goodsInitialList;
            if (dataToAdd.length > 0) {
                // 先生成新ID避免key重复
                let newItems: GoodsListItemType[] = [];
                dataToAdd.forEach(item => {
                    newItems.push(new GoodsListItemType(item.goodsImg, item.goodsName, item.title, item.price, item.priceVal, item.reviewCount, item.positiveRate, item.category, item.aspectRatio));
                });
                // 临时放入 listData 以便于筛选
                this.originalData = this.originalData.concat(newItems);
                // 重新应用所有筛选条件
                this.applyFilter();
                return true;
            }
        }
        return false;
    }
    //通知ui更新
    public reloadData(newData: GoodsListItemType[]): void {
        this.listData = newData;
        this.notifyDataReload();
    }
    // 统一的筛选执行方法
    private applyFilter() {
        let result = this.originalData;
        // 1. 分类筛选
        if (this.currentCategory !== null) {
            result = result.filter(item => item.category === this.currentCategory);
        }
        // 2. 关键词筛选
        if (this.currentKeyword && this.currentKeyword.trim() !== '') {
            result = result.filter(item => item.title.toLowerCase().includes(this.currentKeyword.toLowerCase()));
        }
        // 3. 价格区间筛选
        if (this.currentMinPrice > 0) {
            result = result.filter(item => item.priceVal >= this.currentMinPrice);
        }
        if (this.currentMaxPrice < Number.MAX_VALUE) {
            result = result.filter(item => item.priceVal <= this.currentMaxPrice);
        }
        // 4. 排序
        if (this.currentSortType === SortType.PRICE_ASC) {
            result.sort((a, b) => a.priceVal - b.priceVal);
        }
        else if (this.currentSortType === SortType.PRICE_DESC) {
            result.sort((a, b) => b.priceVal - a.priceVal);
        }
        else if (this.currentSortType === SortType.SALES) {
            result.sort((a, b) => b.reviewCount - a.reviewCount);
        }
        this.reloadData(result);
    }
    // 简单的关键词筛选接口（兼容旧代码）
    public filter(keyword: string): void {
        this.currentKeyword = keyword;
        this.applyFilter();
    }
    // 高级筛选接口
    public advancedFilter(minPrice: number, maxPrice: number, sortType: SortType) {
        this.currentMinPrice = minPrice;
        this.currentMaxPrice = maxPrice;
        this.currentSortType = sortType;
        this.applyFilter();
    }
    // 按分类筛选商品
    public filterByCategory(category: GoodsCategory | null): void {
        this.currentCategory = category;
        this.applyFilter();
    }
    public sort(type: number): void {
        // 兼容旧接口，映射到新的排序类型
        let sortType = SortType.DEFAULT;
        if (type === 1)
            sortType = SortType.PRICE_ASC;
        if (type === 2)
            sortType = SortType.PRICE_DESC;
        this.currentSortType = sortType;
        this.applyFilter();
    }
    // 随机打乱数据 (Shuffle)
    public shuffle(): void {
        // Fisher-Yates Shuffle Algorithm (ArkTS compatible)
        for (let i = this.originalData.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            let temp = this.originalData[i];
            this.originalData[i] = this.originalData[j];
            this.originalData[j] = temp;
        }
        // 重新应用筛选以更新显示
        this.applyFilter();
    }
}
