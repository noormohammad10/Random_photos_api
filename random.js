const imgcont =document.getElementById('container');
        let bt =document.getElementById('btn');
        bt.addEventListener("click",newimg);
        function newimg(){  
                 for(i=0; i<10;i++){
                    const newimg =document.createElement("img");
                    newimg.src= `https://picsum.photos/300?random=${Math.floor(Math.random()*1000)}`;
                    imgcont.appendChild(newimg);
            }
        }