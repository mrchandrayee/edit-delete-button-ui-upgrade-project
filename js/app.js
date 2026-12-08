const toast=document.querySelector("#toast");
let toastTimer;
document.querySelectorAll("[data-action]").forEach(button=>{
  button.addEventListener("click",()=>{
    const action=button.dataset.action;
    toast.textContent=action==="Delete"?"Delete action selected":"Edit action selected";
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer=setTimeout(()=>toast.classList.remove("show"),1700);
  });
});
