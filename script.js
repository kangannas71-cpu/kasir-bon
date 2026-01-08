let items = [];

function addRow(){
  const table = document.getElementById('items');
  const row = table.insertRow();
  row.innerHTML = `<td><input type='number'></td>
                   <td><input></td>
                   <td><input type='number'></td>`;
}

function collectItems(){
  const rows = document.querySelectorAll('#items tr');
  items = [];
  rows.forEach((r,i)=>{
    if(i>0){
      const c = r.querySelectorAll('input');
      if(c[1].value){
        items.push({
          qty:parseInt(c[0].value||0),
          nama:c[1].value,
          harga:parseInt(c[2].value||0)
        });
      }
    }
  });
  localStorage.setItem('items',JSON.stringify(items));
  return items;
}

function lihatBon(){
  collectItems();
  window.open('bon.html');
}

function kirimWA(){
  const data = collectItems();
  let total=0;
  let text="NOTA PEMBELIAN%0A";
  data.forEach(i=>{
    const j=i.qty*i.harga;
    total+=j;
    text+=`${i.qty} x ${i.nama} @${i.harga} = ${j}%0A`;
  });
  text+=`%0ATotal: Rp ${total}`;
  window.open("https://wa.me/?text="+text);
}
