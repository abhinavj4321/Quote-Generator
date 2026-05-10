const api_url = "https://dummyjson.com/quotes/random";
const quote=document.getElementById("quote");
const author=document.getElementById("author");
async function getQuote(url){
    const response=await fetch(url);
    var data=await response.json();
    quote.innerHTML=data.quote;
    author.innerHTML=data.author;
}

getQuote(api_url);

function post()
{
    window.open("https://twitter.com/intent/tweet?text="+quote.innerHTML+"    ..... "+author.innerHTML,"Post Window", "width=600px,height=500px");
}