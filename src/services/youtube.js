export async function fetchComments(videoId) {
  const data = await fetch(
    `https://www.googleapis.com/youtube/v3/commentThreads?part=snippet&videoId=${videoId}&key=${process.env.YOUTUBE_API_KEY}&maxResults=10`,
  );

  const result = await data.json();
  const comment = result.items.map((item) => {
    const details = item.snippet.topLevelComment.snippet;

    return { author: details.authorDisplayName, comment: details.textOriginal };
  });

  return comment;
}
