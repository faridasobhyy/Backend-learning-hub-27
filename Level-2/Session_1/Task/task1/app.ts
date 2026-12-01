export{}



type itemId = number | string;
type ItemCategory = "electronics" | "books"|"personal";
enum ItemStatus {
  Lost = "Lost",
  Found = "Found",
  Returned = "Returned",
}

interface LostItem {
  id: itemId;
  name: string;
  category: ItemCategory;
  status: ItemStatus;
  description?: string;
  readonly reportedAt: Date;
}

let item1: LostItem = {
  id: 1,
  name: "phone",
  category: "electronics",
  status: ItemStatus.Lost,
  reportedAt: new Date(),
};

let item2: LostItem = {
  id: 2,
  name: "book",
  category: "books",
  status: ItemStatus.Lost,
  reportedAt: new Date(),
};

  
function reportedItem(name: string, category: ItemCategory, id: itemId, status: ItemStatus=ItemStatus.Lost):LostItem {
  return {
    id,
    name,
    category,
    status,

    reportedAt: new Date(),
  };
}
function findItem(items:LostItem[],id:itemId):LostItem|undefined{
    return items.find(item=>id===item.id)
}
const reportedItems:LostItem[]=[item1,item2]

const location:[string,number]=["Building 18",33]
console.log(`${item1.name} and ${item2.name} were found in ${location[0]} room ${location[1]}` )


function formatId (ItemID:itemId):number{
    if(typeof(ItemID)==="string"){
       return Number(ItemID)
    }
    return ItemID
}


function wrapInResponse<T>(obj:T):{success:boolean,data:T}{
  return{
    success:true,
data:obj
  }}

wrapInResponse<LostItem>(item1);
wrapInResponse<LostItem[]>(reportedItems);

function update(item:LostItem ,updates:Partial<LostItem>):LostItem{
return{...item,...updates}

} 
class rescueTeam{
  constructor( readonly teamName:string,
   private reportedItems:LostItem[]){}
  
   public addLostItem(item:LostItem) {
    this.reportedItems.push(item)
  }
 public  display(){
    console.log(this.reportedItems)
  }
}


