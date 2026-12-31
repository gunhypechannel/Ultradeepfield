# fb-20261231: a player (Android app, 30 Dec) asked for a password reset, tapped the email link and landed on the plain sign-in
# screen with no reset page. Auth logs: the link was used once at 23:47:47 (13 s after it was sent), then his two taps at 23:48:07
# and 23:48:30 were refused "Email link is invalid or has expired". An expired or already-used link comes back to the game as
# #error=access_denied&error_code=otp_expired&error_description=..., and the sign-in screen showed no word about it.
# Now the sign-in screen says the link expired or was used, and how to get a new one; the error is cleared from the address.
# Patches docs/udf-supabase.js in place (that file is not rebuilt by rebuild.sh).
import sys
p = sys.argv[1] if len(sys.argv) > 1 else 'docs/udf-supabase.js'; t = open(p, encoding='utf-8').read()
R = [
 ('  var HERE = location.origin + location.pathname;\n',
  '  var HERE = location.origin + location.pathname;\n'
  '  var LINKERR = (function () { try { var h = new URLSearchParams(String(location.hash || "").replace(/^#/, "")); return h.get("error_code") || h.get("error") || ""; } catch (x) { return ""; } })(); /* fb-20261231 an email link that expired or was already used */\n'),
 ('  function signInScreen(startMode) {\n',
  '  function signInScreen(startMode, startMsg) {\n'),
 ('      var sub = sb.auth.onAuthStateChange(function (ev, s) { if (mode !== "newpw"',
  '      if (startMsg) draw(startMsg); /* fb-20261231 */\n'
  '      var sub = sb.auth.onAuthStateChange(function (ev, s) { if (mode !== "newpw"'),
 ('return Promise.resolve(sb.auth.signOut({ scope: "local" })).catch(function () {}).then(function () { return signInScreen("in"); });',
  'return Promise.resolve(sb.auth.signOut({ scope: "local" })).catch(function () {}).then(function () {\n'
  '        if (!LINKERR) return signInScreen("in");\n'
  '        try { history.replaceState(null, "", HERE + location.search); } catch (x) {} /* fb-20261231 */\n'
  '        return signInScreen("in", "That email link has expired or was already used (each link works once). To set a new password, tap \\u201cForgot password?\\u201d below and open only the newest email from us.");\n'
  '      });'),
]
for a, b in R:
    assert t.count(a) == 1, a
    t = t.replace(a, b, 1)
open(p, 'w', encoding='utf-8').write(t)
print('ok')
