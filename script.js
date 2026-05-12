let arr=[
    "i want get ready @9am",
    "i want to study @11am",
    " i want to sleep @11pm"
]
function display()
{
    let trs="";
    for(let i in arr)
{
     trs+=`
     <tr>
                <td>
                      ${arr[i]}
                </td>
                <td>
                    <button onclick="deleteTask(${i});" class="btn">Delete</button>
                </td>
                <td>
                    <button onclick="editTask(${i});" class="btn">Edit</button>
                </td>
            </tr>
    `

}
let table=`
<table border="2px">
${trs}
</table>
`
console.log(table);
document.getElementById("ref").innerHTML=table;


}
display();
function deleteTask(index)
{
     let res=confirm("want to delete");
     if(res==false)
     {
        return;
     }
    arr.splice(index,1);
    display();
}
function addTask(e)
{
    e.preventDefault();
    
     let enTask=document.getElementById("tb").value;
     if(enTask.trim()=="")
     {
        alert("please enter a task");
        return;
     }
      arr.push(enTask);
    display();
    document.getElementById("tb").value="";

     display();

}
function editTask(i)
{
    let enTask=prompt("enter the task");
    if(enTask.trim()=="")
    {
        alert("pleasee enter a valid task");
        return;
    }

     let res=confirm("want to update?");
    if(res==false){
        return;
    }
    arr[i]=enTask;
    display();


}
