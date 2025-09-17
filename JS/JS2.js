let data =[]
axios.get("https://hexschool.github.io/js-filter-data/data.json")
.then(function(response){
    data = response.data;
    
})

//渲染
const center = document.querySelector(".showList");
function renderData(data){
    let str ="";
    data.forEach(function(item){
        const list = `<tr><td>${item.作物名稱}</td><td>${item.市場名稱}</td><td>${item.上價}</td><td>${item.中價}</td><td>${item.下價}</td>
                      <td>${item.平均價}</td><td>${item.交易量}</td></tr>`
        str += list;
    })
    center.innerHTML = str;
}

//分類
const vegetables = document.querySelector(".vegetablesBtn");
const fruits = document.querySelector(".fruitsBtn");
const flowers = document.querySelector(".flowersBtn");
let newData =[]
const sortSelect = document.querySelector(".sort-select")
vegetables.addEventListener("click", e=>{
    let vegetablesData =  data.filter(item => item.種類代碼 === "N04")
    renderData(vegetablesData);
    newData = vegetablesData.map(item => ({ ...item }));
    sortSelect.selectedIndex = 0;

})
fruits.addEventListener("click", e=>{
    let fruitsData =  data.filter(item => item.種類代碼 === "N05")
    renderData(fruitsData);
    newData = fruitsData.map(item => ({ ...item }));
    sortSelect.selectedIndex = 0;
})
flowers.addEventListener("click", e=>{
    let flowersData =  data.filter(item => item.種類代碼 === "N06")
    renderData(flowersData);
    newData = flowersData.map(item => ({ ...item }));
    sortSelect.selectedIndex = 0;
})

//排序
const option = document.querySelector(".sort-select");
option.addEventListener("change", function () {
    if (this.value === "依上價排序") {
        const newSortData = newData.sort((a,b) =>a["上價"] - b["上價"])
        renderData(newSortData);
    }
    if (this.value === "依中價排序") {
        const  newSortData = newData.sort((a,b) =>a["中價"] - b["中價"])
        renderData(newSortData);
    }
    if (this.value === "依下價排序") {
        const  newSortData = newData.sort((a,b) =>a["下價"] - b["下價"])
        renderData(newSortData);
    }
    if (this.value === "依平均價排序") {
        const  newSortData = newData.sort((a,b) =>a["平均價"] - b["平均價"])
        renderData(newSortData);
    }
    if (this.value === "依交易量排序") {
        const newSortData = newData.sort((a,b) =>a["交易量"] - b["交易量"])
        renderData(newSortData);
    }
})
//升降序
const upbuttom = document.querySelectorAll("span");
upbuttom.forEach(function(item){
    item.addEventListener("click", e=>{
        if(e.target.getAttribute("data-sort") === "up"){
            const  newSortData = newData.sort((a,b) =>b["平均價"] - a["平均價"])
            renderData(newSortData);
        }else if(e.target.getAttribute("data-sort") === "down"){
            const  newSortData = newData.sort((a,b) =>a["平均價"] - b["平均價"])
            renderData(newSortData);
        }
    })
})



//搜尋
const search = document.querySelector(".search")

search.addEventListener("click", e=>{
    const text = document.querySelector("#crop")
    let searchTerm = text.value
    if(searchTerm===""){
        alert("請輸入內容")
        return;
    }
    sortSelect.selectedIndex = 0;
    const searchData = data.filter(item =>
    typeof item.作物名稱 === "string" && item.作物名稱.includes(searchTerm)
    )
    renderData(searchData);
    if(searchData.length === 0){
        center.innerHTML = `<td colspan="7" class="text-center p-3">查無資料</td>`
    }
    text.value ="";
})

