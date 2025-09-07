const dropList=document.querySelectorAll(".drop-list select");
const getButton=document.querySelector(".getExchangeRate");

for(let i=0;i<dropList.length;i++){
    for(let currCode in country_code){
        let selected="";
        if(i===0 && currCode=="USD"){
            selected="selected";
        }else if(i===1 && currCode=="IDR"){
            selected="selected";
        }
        let optionTag= `<option value="${currCode}" ${selected}>${currCode}</option> `
        dropList[i].insertAdjacentHTML("beforeend", optionTag);  
        // <option value="USD" selected>USD</option>
    }
    dropList[i].addEventListener("change",e=>{
        let code=e.target.value;
        let imgTag=dropList[i].parentElement.querySelector("img");
        imgTag.src = `https://flagsapi.com/${country_code[code]}/shiny/64.png`;
    })
}
getButton.addEventListener("click",e=>{// e adalah kotak object yang menjadi variabel untuk menampung yang kt setting
    e.preventDefault();
    getExchangeRate();
})
async function getExchangeRate(){
    const amount=document.querySelector(".amount input")
    let amountVal = amount.value
    if(amountVal== "" || amountVal == "0"){
        amount.value="1";
        amountVal= 1;

    }
    let fromCurrency = dropList[0].value;
    let toCurrency = dropList[1].value;
    let url = `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`;

    try {
        let response = await fetch(url);                          // Kirim request ke API dan tunggu respons (HTTP)
        let data = await response.json();                         // Parse body respons ke objek JavaScript (JSON → Object)
        let rate = data.rates[toCurrency];                        // Ambil nilai kurs untuk mata uang tujuan (mis. data.rates["IDR"])
        let convertedAmount = (amountVal * rate).toFixed(2);      // Hitung hasil konversi & bulatkan 2 desimal
        let displayAmount = convertedAmount;
        if(toCurrency=="IDR"){
            displayAmount=(convertedAmount/1000).toFixed(3);
        }
        const exchangeRateTxt = document.querySelector(".exchange-rate"); // Ambil elemen tempat menampilkan hasil
        exchangeRateTxt.innerText = `${amountVal} ${fromCurrency} = ${displayAmount} ${toCurrency}`; // Tampilkan hasil konversi ke layar
    } catch (err) {
        console.error("Gagal mengambil data:", err);     
}
}
