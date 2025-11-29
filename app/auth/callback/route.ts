import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get("code")
  const next = searchParams.get("next") ?? "/dashboard"

  if (code) {
    const supabase = await createClient()

    const { data, error } = await supabase.auth.exchangeCodeForSession(code)

    if (!error && data.session) {
      // Get the provider token (Facebook access token)
      const providerToken = data.session.provider_token
      const providerRefreshToken = data.session.provider_refresh_token
      const user = data.user

      if (providerToken && user) {
        // Extract Facebook user info from user metadata
        const userMetadata = user.user_metadata

        // Store the Facebook access token in user_tokens table
        const { error: tokenError } = await supabase.from("user_tokens").upsert(
          {
            user_id: user.id,
            provider: "facebook",
            access_token: providerToken,
            refresh_token: providerRefreshToken || null,
            token_expires_at: data.session.expires_at ? new Date(data.session.expires_at * 1000).toISOString() : null,
            provider_user_id: userMetadata?.provider_id || userMetadata?.sub || null,
            provider_email: user.email || null,
            provider_name: userMetadata?.full_name || userMetadata?.name || null,
            provider_avatar_url: userMetadata?.avatar_url || userMetadata?.picture || null,
            scopes: ["public_profile", "email", "pages_messaging", "pages_manage_metadata"],
          },
          {
            onConflict: "user_id,provider",
          },
        )

        if (tokenError) {
          console.error("Error storing user token:", tokenError)
        }
      }

      const forwardedHost = request.headers.get("x-forwarded-host")
      const isLocalEnv = process.env.NODE_ENV === "development"

      if (isLocalEnv) {
        return NextResponse.redirect(`${origin}${next}`)
      } else if (forwardedHost) {
        return NextResponse.redirect(`https://${forwardedHost}${next}`)
      } else {
        return NextResponse.redirect(`${origin}${next}`)
      }
    }
  }

  // Return the user to an error page with instructions
  return NextResponse.redirect(`${origin}/auth/error?message=Could not authenticate with Facebook`)
}
