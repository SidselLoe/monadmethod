// The 2027 Upgrade: free year-end workbook, live workshop and weekly note.
// Everything that is likely to change sits here, so the pages never need editing for it.

export const upgrade = {
  /** Kit form "The 2027 Upgrade (website)". Its confirmation email is the welcome email: the button confirms and opens the workbook. */
  kitFormId: "10387297",
  /** Optional Kit tag id, so workbook signups can be told apart from newsletter signups. */
  kitTagId: "",
  /** Where "Open the workbook" goes. The PDF sits in /public; replace that file to update the workbook. */
  workbookUrl: "/the-2027-upgrade-workbook.pdf",
  /** Optional one-minute video on the signup page. Leave empty to hide the block. */
  videoSrc: "",
  videoPoster: "",
  /** Optional sign-up link for the live workshop. Leave empty and the page says the link comes by email. */
  workshopUrl: "",
  workshopDay: "Sunday 17 January",
  workshopShort: "17 January",
  workshopStart: "18:00 UK time",
  workshopTime: "18:00 to 18:45 UK time",
  activationTime: "19:00",
  /** When the live workshop ends (18:45 UK time). After this the pages stop mentioning it by themselves. */
  workshopEnds: "2027-01-17T18:45:00Z",
  /** The address people share with a friend. */
  shareUrl: "monadmethod.com/2027",
  signupPath: "/2027",
  thankYouPath: "/2027/thank-you",
};

/** True until the live workshop has ended. */
export const workshopOpen = () => Date.now() < Date.parse(upgrade.workshopEnds);
