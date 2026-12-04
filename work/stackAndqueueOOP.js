class Stack{
    constructor(arr = []){
        this.arr = arr;
    }
    add(item){
        return this.arr.push(item)
    }
    get(){
        return this.arr.pop();
    }
    show(){
        return this.arr;
    }
}
class Queue{
    constructor(arr = []){
        this.arr = arr;
    }
    add(item){
        return this.arr.push(item)
    }
    get(){
        return this.arr.shift();
    }
    show(){
        return this.arr;
    }
}

let arrStack = [1,3,4]
let stack = new Stack();
stack.add(1);
console.log(stack.show());
stack.add(2);
console.log(stack.show());
stack.get();
console.log(stack.show());

let stack2 = new Stack(arrStack);
stack2.add(1);
console.log(stack2.show());
stack2.add(2);
console.log(stack2.show());
stack2.get();
console.log(stack2.show());
