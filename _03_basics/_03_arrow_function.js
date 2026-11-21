const show = () => {
    setTimeout(() => {
      console.log(this.name);
    }, 1000);
  };
  
  const a = { name: "sujit", show: show };
  const b = { name: "hitesh", show: show };
  
  a.show();
  b.show();