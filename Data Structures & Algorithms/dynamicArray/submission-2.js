class DynamicArray {
    /**
     * @constructor
     * @param {number} capacity
     */
    constructor(capacity) {
        this.capacity = capacity;
        this.size = 0;
        this.data = new Array(capacity);
    }

    /**
     * @param {number} i
     * @returns {number}
     */
    get(i) {
        return this.data[i];
    }

    /**
     * @param {number} i
     * @param {number} n
     * @returns {void}
     */
    set(i, n) {
        this.data[i] = n;
    }

    /**
     * @param {number} n
     * @returns {void}
     */
    pushback(n) {
        if(this.size === this.capacity){
            this.resize();
        }
        this.data[this.size++] = n;
    }

    /**
     * @returns {number}
     */
    popback() {
        const value = this.data[--this.size];
        this.data[this.size] = undefined;
        return value;
    }

    /**
     * @returns {void}
     */
    resize() {
        const newData = new Array(this.capacity * 2);
        for(let i=0;i<this.size;i++){
            newData[i] = this.data[i]
        }
        this.data = newData;
        this.capacity *=2;
    }

    /**
     * @returns {number}
     */
    getSize() {
        return this.size;
    }

    /**
     * @returns {number}
     */
    getCapacity() {
        return this.capacity;
    }
}
