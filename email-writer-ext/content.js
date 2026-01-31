console.log("email writer extension-content script loded")



function createAIButton(className){


    const button = document.createElement('div');
    button.className=`t-I J-J5-Ji aoO v7 T-I-atl L3 ${className}`;
    button.style.marginRight='8px';
    button.innerHTML='AI-Rely';
    button.setAttribute('role','button');
    button.setAttribute('data-tooltip','Generate AI Reply');

    return button;

}
function createToneSelector(){
    const select = document.createElement('select')
    select.className='ai-tone-selector'

    Object.assign(select.style,{
        marginRight:'8px',
        padding:'2px 8px',
        borderRadius:'18px',
        border:'1px solid #dadce0',
        backgroundColor:'#fff',
        fontSize:'14px',
        cursor:'pointer'       
    });

    const tones=['professional','friendly','casual','urgent']
    tones.forEach(tone=>{
        const option=document.createElement('option');
        option.value=tone.toLowerCase();
        option.innerHTML=tone;
        select.appendChild(option);
    })

    return select;
}



function findComposeToolBar(){

    const selectors =[
        '.aDh',
        '.btC',
        '[role="dialog"]',
        '.gU.Up'
    ]

    for (const selector of selectors) {
        const toolbar = document.querySelector(selector);
        if(toolbar){
            return toolbar;
        }
        return null;
    }
}

    function getEmailContent(){

        const selectors =[
            '.h7',
            '.a3s.aiL',
            '.gmail_quote',
            '[role="presentation"]'
        ];

        for(const selector of selectors){
            const content=document.querySelector(selector);
            if(content){
                return content.innerText.trim();
            }
            else{
                return '';
            }
        }
        

    } 


async function injectButton(){

     const existingButton = document.querySelector('.ai-reply-button');
     if(existingButton) return;

     const toolbar = findComposeToolBar();
     if(!toolbar){
        console.log("toolbar not found")
        return;
     }
     console.log("toolbar found, creating AI button");
     const button = createAIButton('ai-reply-button');
     const toneSelector = createToneSelector();
     button.addEventListener('click',async()=>{
        try{
            button.innerHTML="Generating.....";
            button.disabled=true;

            const emailContent = getEmailContent();
            const selectedTone =toneSelector.value;
            const response = await fetch("http://localhost:8080/api/email/generate",{
                method:'POST',
                headers:{
                    'content-Type':'application/json',
                },
                body:JSON.stringify({
                    emailContent:emailContent,
                    tone:selectedTone
                })
            })

            if(!response.ok){
                throw new Error('API Request Failed')
            }

           const generatedReply = await response.text();
           const composeBox = document.querySelector('[role="textbox"][g_editable="true"]');
            if(composeBox){
                composeBox.focus();
                document.execCommand('insertText',false,generatedReply);
            }else{
                console.error("compose Box is not found")
            }
            
        
        }
        catch(error){
            console.error(error)
            alert("falied to generate the reply")
        }finally{
            button.innerHTML='AI-Reply'
            button.disabled=false;
        }

     });

     toolbar.insertBefore(button,toolbar.firstChild);
     toolbar.insertBefore(toneSelector,button);

}

const observer = new MutationObserver((mutations)=>{
    for(const mutation of mutations){
        const addedNodes =Array.from(mutation.addedNodes);
        const hasComposeElements = addedNodes.some(node=>
            node.nodeType === Node.ELEMENT_NODE &&
            (node.matches('.aDh, .btC, [role="dialog"]') || node.querySelector('.aDh, .btC, [role="dialog"]'))
        );
        
       
        if(hasComposeElements) {
            console.log("Compose Window Detected")
            setTimeout(injectButton,500)
        }
    }
});

    observer.observe(document.body,{
        childList:true,
        subtree:true,
    })


