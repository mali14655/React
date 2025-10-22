
// making custom react

// virtualDom
// from reactComponent.createElement()
const reactComponent={
    type:"a",
    props:{
        class:"myElement",
        href:"https://google.com"
    },
    children:"Hello Click me "
}


// given to ReactDom
function render(reactComponent,root){

    let myElement=document.createElement(reactComponent.type);
    myElement.setAttribute("href",reactComponent.props.href);
    myElement.setAttribute("class",reactComponent.props.class);
    myElement.innerHTML=reactComponent.children

    root.append(myElement);
}


//root where to render:
const root= document.querySelector("#root");
render(reactComponent,root);