const {spawn} = require('child_process')
const http = require('http')
const fs = require('fs')

const server = http.createServer(function (req, res) {
  let body = []
  req.on('data', (chunk)=>{
    body.push(chunk)
  })
  
  req.on('end', ()=>{
    const parsedBody = Buffer.concat(body).toString();
    fs.writeFile('./test.py', parsedBody, 'utf-8', function(error){
      const pythonProcess = spawn('python' , ['test.py'])

      let resultData = ''
      pythonProcess.stdout.on('data', (data) => {
        resultData += data.toString()
      })

      pythonProcess.on('close', (code) => {
        res.writeHead(200, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({
          result: resultData
        }))
      })
    })
  })
  

}).listen(3000, function () {
  console.log('server running at http://127.0.0.1:3000')
})