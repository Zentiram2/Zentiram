var mainImg,mainImgs;
var i=0;
var timer;



function init()
{
mainImgs=["robotClash/IMG_3538.jpg",
    "robotClash/IMG_3539.jpg",
    "robotClash/IMG_3540.jpg",
    "robotClash/IMG_3541.jpg",
    "robotClash/IMG_3542.jpg",
    "robotClash/IMG_3543.jpg",
    "robotClash/IMG_3544.jpg",
    "robotClash/IMG_3545.jpg",
    "robotClash/IMG_3546.jpg",
    "robotClash/IMG_3547.jpg",
    "robotClash/IMG_3548.jpg",
    "robotClash/IMG_3549.jpg",
    "robotClash/IMG_3550.jpg",
    "robotClash/IMG_3551.jpg",
    "robotClash/IMG_3552.jpg",
    "robotClash/IMG_3553.jpg",
    "robotClash/IMG_3554.jpg",
    "robotClash/IMG_3555.jpg",
    "robotClash/IMG_3556.jpg",
    "robotClash/IMG_3557.jpg",
    "robotClash/IMG_3558.jpg",
    "robotClash/IMG_3560.jpg",
    "robotClash/IMG_3561.jpg",
    "robotClash/IMG_3562.jpg",
    "robotClash/IMG_3563.jpg",
    "robotClash/IMG_3564.jpg",
	"robotClash/IMG_3559.jpg"];

mainImg=document.getElementById("mainImg");


swapImg();

}


function swapImg()
{
	mainImg.src=mainImgs[i]; 
	timer=setTimeout(swapImg,175);
	if (i<mainImgs.length-1) {i++;}
}
