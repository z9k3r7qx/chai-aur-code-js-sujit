function getresult(username){
    if(!username){ //execute on undefined,null,empty string like ""
        console.log(username.length);
        console.log("Username must provide");
        return;
    }
    // execute on string like "sujit"  or "  " with space also
    console.log(username.length);
    return `${username} is log in`
}

// const result = getresult("sujit");
const result = getresult("");
// const result = getresult(" ");
// const result = getresult(null);
// const result = getresult();
console.log(result);