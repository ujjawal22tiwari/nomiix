document.addEventListener("DOMContentLoaded", function () {


    document.getElementById("accountList").addEventListener("click", changeAccount);


    // document.getElementById("userAdderss").addEventListener("click", copyAddress);


    document.getElementById("transferFund").addEventListener("click", handler);

    document.getElementById("header_network").addEventListener("click", getOpenNetwork);

    document.getElementById("network_item").addEventListener("click", getSelectedNetwork);

    document.getElementById("add_network").addEventListener("click", setNetwork);

    document.getElementById("loginAccount").addEventListener("click", loginUser);

    document.getElementById("accountCreate").addEventListener("click", createUser);

    document.getElementById("openCreate").addEventListener("click", openCreate);

    document.getElementById("sign_up").addEventListener("click", signUp);

    document.getElementById("login_up").addEventListener("click", login);

    // document.getElementById("logout").addEventListener("click", logout);
    document.getElementById("open_Transfer").addEventListener("click", openTransfer);

    document.getElementById("goBack").addEventListener("click", goBack);

    document.getElementById("open_Import").addEventListener("click", openImport);

    document.getElementById("goBack_import").addEventListener("click", importGoBack)



    document.getElementById("open_activity").addEventListener("click", openActivity);

    document.getElementById("open_assets").addEventListener("click", openAssets);

    document.getElementById("goHomePage").addEventListener("click", goHomePage);

    document.getElementById("openAccountImport").addEventListener("click", openImportModel);


    document.getElementById("close_import_account").addEventListener("click", closeImportModel);

    document.getElementById("add_new_token").addEventListener("click", addToken);

    document.getElementById("add_New_Account").addEventListener("click", addAccount);





})


let providerURL = 'https://eth-sepolia.g.alchemy.com/v2/h9ZKm1Pf8KQLHyV4tjgb4ZIqHu8u85Bh';
// let provider;
let privateKey;
let address;


function handler() {
    document.getElementById("transfer_center").style.display = "flex";


    const amount = document.getElementById("amount").value;
    const Address = document.getElementById("address").value;

    // const private_Key = "ac30d74f8dfe34d0088d632433cbfcfe6bcda27b4f964caadddf6671efa4e944"

    // const testAccount = '0x3f9AF7f1C64E48008FEC1E2A91255d65D09025Cb';

    const provider = new ethers.providers.JsonRpcProvider(providerURL);

    let wallet = new ethers.Wallet(private_Key, provider);

    const tx = {
        to: Address,
        value: ethers.utils.parseEther(amount)

    };

    let a = document.getElementById("link");
    a.href = 'somelink url';

    wallet.sendTransaction(tx).then((txObj) => {
        console.log('txHash: ', txObj.hash);
        document.getElementById("transfer_center").style.display = "none";

        const a = document.getElementById("link");
        a.href = `https://mumbai.polygonscan.com/tx/${txObj.hash}`;
        document.getElementById('link').style.display = "block";


    });

};

function checkBlance() {

    const provider = new ethers.providers.JsonRpcProvider(providerURL);

    provider.getBalance(address).then((balance) => {
        const balanceInEth = ethers.utils.formatEther(balance);
        document.getElementById("accountBlance").innerHTML = `${balanceInEth} ETH`;

        document.getElementById("userAddress").innerHTML = `${address.slice(0, 15)}`;
    });









};

function getOpenNetwork() {


    document.getElementById("network").style.display = "block";




};

function getSelectedNetwork() {

    const element = document.getElementById("selected_network");
    element.innerHTML = e.target.innerHTML;


    if (e.target.innerHTML == "Ethereum Mainnnet") {
        providerURL = 'https://eth-mainnet.g.alchemy.com/v2/h9ZKm1Pf8KQLHyV4tjgb4ZIqHu8u85Bh';

        document.getElementById("network").style.display = "none";



    } else if (e.target.innerHTML == "polygon Mainnet") {
        providerURL = 'https://rpc.ankr.com/polygon';
        document.getElementById("network").style.display = "none";

    } else if (e.target.innerHTML == "polygon Mumbai") {
        providerURL = 'https://polygon-mumbai.g.alchemy.com/v2/aWUA2-ed7vIE732IuFRlJ0laBF3KrJbH';
        document.getElementById("network").style.display = "none";

    } else if (e.target.innerHTML == " seploia Testnet") {
        providerURL = 'https://rpc.ankr.com/eth_sepolia/57a51c2bd3a4a7478a4da70bd2cd34b7c33b08803a67b6a0d4de38c08218eede';
        document.getElementById("network").style.display = "none";

    }

    console.log(providerURL);

};

function setNetwork() {

    document.getElementById("network").style.display = "none";



};

function loginUser() {

    document.getElementById("createAccount").style.display = "none";
    document.getElementById("LoginUser").style.display = "block";
};

function createUser() {


    document.getElementById("createAccount").style.display = " block";
    document.getElementById("LoginUser").style.display = " none";
};

function openCreateUser() {

    document.getElementById("createAccount").style.display = "  none";
    document.getElementById("create_popUp").style.display = " block";
};



function signUp() {
    const name = document.getElementById("sign_up_name").value;
    const email = document.getElementById("sign_up_email").value;
    const password = document.getElementById("sign_up_password").value;
    const PasswordConfirm = document.getElementById("sign_up_PasswordConfirm").value;

    document.getElementById("field").style.display = " none";
    document.getElementById("center").style.display = " block";

    const wallet = ethers.Wallet.createRandom();

    if (wallet.address) {
        console.log(wallet)

        const url = "http://localhost:3000/api/v1/users/signup";
        const data = {
            name: name,
            email: email,
            password: password,
            PasswordConfirm: PasswordConfirm,
            address: wallet.address,
            private_key: wallet.privateKey,
            mnemonic: wallet.mnemonic.phrase,

        };

        fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data),
        }).then((respones) => respone.JSON()).then((result) => {
            document.getElementById("createdAddress").innerHTML = wallet.address;

            document.getElementById("createdPrivateKey").innerHTML = wallet.privateKey;

            document.getElementById("createdMnemonic").innerHTML = wallet.mnemonic.phrase;


            document.getElementById("center").style.display = " none";
            document.getElementById("accountData").style.display = "block";
            document.getElementById("sign_up").style.display = " none";

            const userWallet = {
                address: wallet.address,
                private_key: wallet.privateKey,
                mnemonic: wallet.mnemonic.phrase,
            };


            const jsonObj = JSON.stringify(userWallet);
            localStorage.setItem("userWallet", jsonObj);

            document.getElementById("goHomePage").style.display = "block";
            window.location.reload();
        }).catch((error) => {
            console.log("ERROR", error);
        });
    }
}

function login() {

    document.getElementById("login_form").style.display = "none";
    document.getElementById("center").style.display = "block";

    const email = document.getElementById("login_email").value;
    const password = document.getElementById("login_password").value;


    const url = "http://localhost:3000/api/v1/users/login";
    const data = {
        email: email,
        password: password,
    };
    fetch(url, {

        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data)
    }).then((respones) => respone.JSON()).then((result) => {
        console.log(result)
        const userWallet = {
            address: result.data.user.address,
            private_key: result.data.user.private_key,
            mnemonic: result.data.user.mnemonic,
        };
        const jsonObj = JSON.stringify(userWallet);
        localStorage.setItem("userWallet", jsonObj);
        window.location.reload();
    }).catch((error) => {
        console.log(error);
    });


};

function logout() {

    localStorage.removeItem("userWallet");
    window.location.reload();
};
function openTransfer() {

    document.getElementById("transfer_form").style.display = "block";
    document.getElementById("home").style.display = "none";


};

function goBack() {

    document.getElementById("transfer_form").style.display = "none";
    document.getElementById("home").style.display = "block";


};
function openImport() {

    document.getElementById("import_token").style.display = "block";
    document.getElementById("home").style.display = "none";


};
function importGoBack() {

    document.getElementById("import_token").style.display = " none";
    document.getElementById("home").style.display = "block";


};

function openActivity() {

    document.getElementById("activity").style.display = "block";
    document.getElementById("assets").style.display = "none";

};

function openAssets() {


    document.getElementById("activity").style.display = "none";
    document.getElementById("assets").style.display = "block";


};
function goHomePage() {

    document.getElementById("create_popUp").style.display = "none";
    document.getElementById("home").style.display = "block";

};



function openImportModel() {

    document.getElementById("import_account").style.display = "block";
    document.getElementById("home").style.display = "none";

};
function closeImportModel() {

    document.getElementById("import_account").style.display = "none";
    document.getElementById("home").style.display = "block";
};
function addToken() {
    const address = document.getElementById("token_address").vlaue;
    const name = document.getElementById("token_name").vlaue;
    const symbol = document.getElementById("token_symbol").vlaue;


    const url = "http://localhost:3000/api/v1/tokens/createtoken";
    const data = {
        name: name,
        address: address,
        symobl: symobl,
    };


    fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(data),

    }).then((respones) => respone.json()).then((result) => {
        console.log(result);
        window.location.reload();
    }).catch((error) => {
        console.log("ERROR", error);;
    });



};

function addAccount() {
    const privateKey = document.getElementById("add_account_private_key").vlaue;

    const provider = new ethers.providers.JsonRpcProvider(providerURL);
    let wallet = new ethers.Wallet(privateKey, provider);
    console.log(wallet);

    const url = "http://localhost:3000/api/v1/account/createaccount";

    const data = {
        privateKey: privateKey,
        address: wallet.address,

    };



    fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(data),

    }).then((respones) => respone.json()).then((result) => {
        console.log(result);
        window.location.reload();
    }).catch((error) => {
        console.log("ERROR", error);;
    });





};
function myFunction() {
    //  console.log(ethers)
    const str = localStorage.getItem("userWallet");
    const parsedObj = JSON.parse(str);

    if (parsedObj?.address) {
        document.getElementById("LoginUser").style.display = "none";
        document.getElementById("home").style.display = "block"

        privateKey = parsedObj.private_key;
        address = parsedObj.address;

        checkBlance(parsedObj.address);




    }

    const tokenRender = document.querySelector(".assest");
    const accountRender = document.querySelector(".accountList");

    const url = "http://localhost:3000/api/v1/tokens/alltoken";

    fetch(url).then((respones) => respones.json()).then((data) => {
        let element = "";

        data.data.tokens.map((token) =>
            element += `<div class = "assets_item">
        <img class = "assets_item_img"
        scr = "./assets/noma.png" 
        />

        <span>${token.address.slice(0, 15)}...</span>
        <span>${token.symbol}</span>
        </div>
        `
        );

        tokenRender.innerHTML = elements;
    }).catch((error) => {
        console.log(error);
    });
    fetch("http://localhost:3000/api/v1/account/allaccount").then((respones) => respones.json()).then((data) => {
        let accounts = "";
        data.data.accounts.map((account, i) =>
            accounts += `

    <div class = "lists">

<p>${i + 1}</p>
<p class = "accountValue" data-address=${account.address} data-privateKey = ${account.privateKey}> ${account.address.slice(0, 25)}...</p>
    
    
    </div>
    
    `

        );
        accountRender.innerHTML = accounts;
    }).catch((error) => {
        console.log(error);
    });
    console.log(privateKey);
};
function copyAddress() {
    navigator.clipboard.writeText(address);
};

function changeAccount() {
    const data = document.querySelector(".accountValue");
    const address = data.getAttribute("data-address");
    const privateKey = data.getAttribute("data_privateKey");

    console.log(privateKey, address);


    const userWallet = {
        address: address,
        private_Key: privateKey,
        mnemonic: "changed",
    };

    const jsonObj = JSON.stringify(userWallet);
    localStorage.setItem("userWallet", jsonObj);

};


window.onload = myFunction;





