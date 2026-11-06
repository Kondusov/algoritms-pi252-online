class hashTable {
  constructor(table) {
    this.table = table;
  }
  show(){
    return this.table;
  }
  // Геттер (работает на чтение)
  get_item(key){
    return this.table[key]
  }
 
  // Сеттер (работает на запись)
    add_item(key,value){
        if(Object.hasOwn(this.table, key)){
            return console.log('Внимание попытка создать коллизию!');
        }else{
            return this.table[key] = value;
        }
    }
    remove_item(key) {
        return delete this.table[key];
    }
}

table = {'user1': 5, 'user2': 3};
const hasTable = new hashTable(table);
console.log(hasTable.get_item('user2')); //  5
console.log(hasTable.add_item('new_user3', 'третий'));
hasTable.remove_item('user1');

console.log(hasTable.show()); // вся таблица