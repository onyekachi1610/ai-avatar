const https = require('https');
const apiKey = Buffer.from('am53b2tvdHVib0BnbWFpbC5jb20:qegFMY4RucALZYwlGQFGk').toString('base64');
const elevenKey = 'sk_5091ffc144f3ff1edfaf2689d21b14d7d550733bd0477d7a';

const dataObj = { source_url: 'https://i.postimg.cc/4YwPYYJN/IMG-4442-copy.jpg' };

const req = https.request({
    hostname: 'api.d-id.com', path: '/talks/streams', method: 'POST',
    headers: { 'Authorization': 'Basic ' + apiKey, 'Content-Type': 'application/json' }
}, res => {
    let body = ''; res.on('data', d => body += d);
    res.on('end', () => {
        const streamData = JSON.parse(body);
        const streamId = streamData.id;
        const sessionId = streamData.session_id;
        console.log("Created Stream:", streamId);

        // We MUST submit a dummy network SDP answer for D-ID to lock the session
        const reqNet = https.request({
            hostname: 'api.d-id.com', path: '/talks/streams/' + streamId + '/sdp', method: 'POST',
            headers: { 'Authorization': 'Basic ' + apiKey, 'Content-Type': 'application/json' }
        }, resNet => {
            let nbody = ''; resNet.on('data', d => nbody += d);
            resNet.on('end', () => {
                console.log("Network Set:", nbody.substring(0, 50));

                // Now test Talk with Custom Voice + Model Array
                const talkData = JSON.stringify({
                    script: {
                        type: 'text', input: 'Hello there, testing elevenlabs custom cloned voice.',
                        provider: { type: 'elevenlabs', voice_id: 'PX2mRuQQDtaUgAawMjSV', model_id: 'eleven_multilingual_v2' }
                    },
                    session_id: sessionId, config: { stitch: true }
                });

                const reqTalk = https.request({
                    hostname: 'api.d-id.com', path: '/talks/streams/' + streamId, method: 'POST',
                    headers: { 'Authorization': 'Basic ' + apiKey, 'Content-Type': 'application/json', 'x-api-key-external': JSON.stringify({ elevenlabs: elevenKey }) }
                }, resTalk => {
                    let tbody = ''; resTalk.on('data', d => tbody += d);
                    resTalk.on('end', () => console.log('Custom Model Status:', resTalk.statusCode, tbody));
                });
                reqTalk.write(talkData); reqTalk.end();
            });
        });
        reqNet.write(JSON.stringify({ answer: { type: "answer", sdp: "v=0\r\no=- 0 0 IN IP4 127.0.0.1\r\ns=-\r\nc=IN IP4 127.0.0.1\r\nt=0 0\r\na=sendrecv" }, session_id: sessionId }));
        reqNet.end();
    });
});
req.write(JSON.stringify(dataObj)); req.end();
