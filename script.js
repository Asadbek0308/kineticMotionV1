const wrapper = document.querySelector(".wrapper");

const layers = 20;
const increment = 2;
const sizing = 20;

for(let i=0; i<layers; i++){
    const layer = document.createElement("div");
    layer.classList = "layer absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]";
        for(let j=0; j< Math.pow((i+increment-1), 2); j++){
            const item = document.createElement("div");
            const angle = (Math.PI * 2 * j) / Math.pow((i+increment-1), 2); // <-- multiply by i
            const x = sizing * i * Math.cos(angle);
            const y = sizing * i * Math.sin(angle);
            const deg = angle * (180 / Math.PI);

            // item.innerText = 1;
            item.classList = `w-1 h-1 bg-black border absolute translate-x-[-50%] translate-y-[-50%] top-[${y}px] left-[${x}px] rotate-z-[${deg}deg]`;

           item.style.animation = `pulse 2s linear infinite`
           item.style.animationDelay = `${i * 0.15}s`;
            
            layer.appendChild(item);
        }
    wrapper.appendChild(layer);
}