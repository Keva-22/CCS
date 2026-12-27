// Verhindert Zeilenumbrüche nach Bindestrichen („CCS-|Teamtrikot“),
// indem nach jedem Bindestrich ein unsichtbarer Wortverbinder eingefügt wird.
export const noBreak = (text: string) => text.replace(/-(?=\p{L})/gu, '-\u2060');
