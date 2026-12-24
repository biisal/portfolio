// Terminal HTTP clients (curl, wget, HTTPie, ...) get the plain-text man page
// instead of the HTML document.
const CLI_USER_AGENT = /\b(curl|wget|httpie|libwww-perl)\//i;

export function isCliUserAgent(userAgent: string | undefined | null): boolean {
  return CLI_USER_AGENT.test(userAgent ?? "");
}

export function isCliRequest(request: Request): boolean {
  return isCliUserAgent(request.headers.get("user-agent"));
}
