const likeButton=document.querySelector(',btn-like');
const unlikeButton=document.querySelector(".btn-unlike");
const likeCount=document.querySelector('.like-count');
let likes=0;
likeButton.addEventListener('click',()=> {
    console.log('Like button clicked');
    likes++;
    likeCount.innerHTML=`${likes}likes`;
});
unlikeButton.addEventListener('click',() =>{
    console.log('unLike Button clicked');
    if(likes>0){
        likes--;
    }
});