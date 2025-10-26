var SiteName=document.getElementById("text")
var SiteURL=document.getElementById("Site-URL")
var SubmitBtn=document.getElementById("Submit-Btn")
var tbody=document.getElementById("table-body")
var errorModal= document.getElementById("errormodal");
var siteNameError=document.getElementById("site-name-error");
var siteURLError=document.getElementById("site-url-error");

var BookMarkArray=[];

var regexs={
    siteNameRegex:/^[A-Z][a-z0-9]{3,15}$/,
    siteURLRegex:/^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})(\/[a-zA-Z0-9#]+\/?)*$/
};

SiteName.addEventListener("input",function(){
    regex(regexs.siteNameRegex,SiteName);
});

SiteURL.addEventListener("input",function(){
    regex(regexs.siteURLRegex,SiteURL);
});

function AddBookMark(){


    if(regex(regexs.siteNameRegex,SiteName)&
        regex(regexs.siteURLRegex,SiteURL)){

     //^ create object
    var data={
        SiteName:SiteName.value,
        SiteURL:SiteURL.value
    };
    //^ push data to array
    BookMarkArray.push(data);

    //^ save to local storage
    saveToLocalStorage();
    console.log(BookMarkArray);

    //^ call display function
    display();

    //^ class delete
    Delete()

    //^ reset form
    resetForm();


    }else{
        showErrorModal()
    }
    
}

if(localStorage.getItem("bookmark")){
    BookMarkArray=JSON.parse(localStorage.getItem("bookmark"));
    console.log(BookMarkArray);
    display();
}

function saveToLocalStorage(){
    localStorage.setItem("bookmark",JSON.stringify(BookMarkArray))
}

function display(){
    var table="";
    for(var i=0 ; i<BookMarkArray.length ; i++){
        table+=`<tr>
                    <th scope="row">${i+1}</th>
                        <td>${BookMarkArray[i].SiteName}</td>
                        <td>
                            <button onclick="VisitSite(${i})" class="btn btn-success"><i class="fa-solid fa-eye"></i> Visit</button>
                        </td>
                        <td>
                            <button onclick="DeleteForm(${i})" class="btn btn-danger"><i class="fa-solid fa-trash"></i> Delete</button>
                        </td>
                </tr>`;
    }

    tbody.innerHTML=table;
}

function resetForm(){
    SiteName.value="";
    SiteURL.value="";

    SiteName.classList.remove("is-valid","is-invalid");
    SiteURL.classList.remove("is-valid","is-invalid");

    SiteName.nextElementSibling.classList.replace("d-block","d-none");
    SiteURL.nextElementSibling.classList.replace("d-block","d-none");
}


function regex(regexValue,InputValue){
    if( regexValue.test(InputValue.value)){
        InputValue.classList.add("is-valid");
        InputValue.classList.remove("is-invalid");
        InputValue.nextElementSibling.classList.replace("d-block","d-none");
        return true;
    }
    else{
        InputValue.classList.add("is-invalid");
        InputValue.classList.remove("is-valid");
        InputValue.nextElementSibling.classList.replace("d-none","d-block");
        return false;
    }
}

function DeleteForm(DeleteIndex){
    BookMarkArray.splice(DeleteIndex,1);
    saveToLocalStorage();
    display();
}

function VisitSite(index){
    window.open(BookMarkArray[index].SiteURL,"_blank");

}

function showErrorModal() {
    errorModal.classList.replace("d-none","d-flex");
}

function Delete(){
    errorModal.classList.replace("d-flex","d-none");
}

function show(){
    siteNameError.classList.replace("d-none","d-block");
    siteURLError.classList.replace("d-none","d-block");
}

