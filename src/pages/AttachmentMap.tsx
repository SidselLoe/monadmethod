import { useEffect } from "react";

// Lead magnet #1, the attachment map, is a self-contained page in /public/attachment-map.html.
// This route gives it the clean link /attachment-map, the same way /welcome/<name> works.
const AttachmentMap = () => {
  useEffect(() => {
    window.location.replace(`/attachment-map.html${window.location.search}`);
  }, []);
  return null;
};

export default AttachmentMap;
