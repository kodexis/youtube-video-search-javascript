const https = require("https");

const apiKey = process.env.YOUTUBE_API_KEY;

if (!apiKey) {
    console.error("Set YOUTUBE_API_KEY first.");
    process.exit(1);
}

const query = encodeURIComponent("python programming");

const url =
    "https://www.googleapis.com/youtube/v3/search" +
    `?part=snippet&q=${query}&type=video&maxResults=10&key=${apiKey}`;

https.get(url, (res) => {

    let body = "";

    res.on("data", chunk => {
        body += chunk;
    });

    res.on("end", () => {

        if (res.statusCode < 200 || res.statusCode >= 300) {
            console.error(body);
            process.exit(1);
        }

        const data = JSON.parse(body);

        for (const item of data.items || []) {

            const videoId = item.id?.videoId;

            if (!videoId) {
                continue;
            }

            console.log(item.snippet?.title);
            console.log(
                `https://www.youtube.com/watch?v=${videoId}`
            );
            console.log();
        }
    });

}).on("error", (error) => {

    console.error(error.message);
    process.exit(1);

});
