let dataStore = [];

export default function handler(req, res){
  if(req.method==='POST'){
    dataStore.push(req.body);
    res.status(200).json({message:'Saved'});
  } else {
    res.status(405).end();
  }
}

export { dataStore };
