export{}



type itemId = number | string;
type ItemCategory = "electronics" | "books";
enum ItemStatus {
  Lost = "Lost",
  Found = "Found",
  Sold = "Sold",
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

function reportedItem(name: string, category: ItemCategory, id: itemId):LostItem {
  return {
    id,
    name,
    category,
    status: ItemStatus.Lost,

    reportedAt: new Date(),
  };
}

function findItem(items:LostItem[],id:itemId):LostItem|undefined{
    return items.find(item=>id===item.id)
}

const reportedItems:LostItem[]=[item1,item2]
const location:[string,number]=["Building 18",33]
console.log('${item1.name} and ${item2.name} were found in ${location[0]} room ${location[1]' )


function (ItemID:itemId):number{
    if(typeof(ItemID)==="string"){
       return Number(ItemID)
    }
    return ItemID
}




