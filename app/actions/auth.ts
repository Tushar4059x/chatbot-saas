"use server"

import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

export async function signOut() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect("/login")
}

export async function getCurrentUser() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  return user
}

export async function getUserToken() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const { data: token } = await supabase
    .from("user_tokens")
    .select("*")
    .eq("user_id", user.id)
    .eq("provider", "facebook")
    .single()

  return token
}

export async function refreshFacebookToken() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return { error: "Not authenticated" }

  // Get current token
  const { data: currentToken } = await supabase
    .from("user_tokens")
    .select("*")
    .eq("user_id", user.id)
    .eq("provider", "facebook")
    .single()

  if (!currentToken?.refresh_token) {
    return { error: "No refresh token available" }
  }

  // Facebook long-lived tokens don't use refresh tokens the same way
  // You would need to implement the Facebook token refresh flow here
  // This is a placeholder for the actual implementation

  return { success: true }
}
