// GROQ for the Home page. The Home Page singleton decides which documents show and in what order.

export const HOME_FAQ_QUERY = `*[_id == "homePage"][0].faq[]->{
  question,
  answer
}`;

const IMAGE = `asset->{ url, metadata { dimensions { width, height }, lqip } }`;

export const HOME_VIDEO_REVIEWS_QUERY = `*[_id == "homePage"][0].videoReviews[]->{
  _id,
  name,
  role,
  spokenName,
  quote { before, highlight, after },
  detail,
  videoUrl,
  landscape,
  posterZoom,
  posterFocusY,
  "avatar": avatar { ${IMAGE} },
  "poster": poster { ${IMAGE} }
}`;
