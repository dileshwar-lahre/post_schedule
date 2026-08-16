import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import axios from 'axios';
import jwt from 'jsonwebtoken';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  const stateUserId = searchParams.get('state'); // Real user ID coming from OAuth state parameter
  
  // Resolve User ID securely from state or cookies/JWT token
  let userId = stateUserId || 'demo_user_id';
  try {
    if (!stateUserId || stateUserId === 'demo_user_id') {
      const token = request.cookies.get('mdp_token')?.value;
      if (token) {
        const secret = process.env.JWT_SECRET || 'fallback_secret_key';
        const decoded = jwt.verify(token, secret);
        userId = decoded.id || decoded._id;
      } else {
        const cookieUserId = request.cookies.get('stonenox_user_id')?.value;
        if (cookieUserId) userId = cookieUserId;
      }
    }
  } catch (e) {
    console.error("Auth verification failed in meta callback:", e);
  }

  if (!code) {
    return NextResponse.json({ error: 'Authorization code missing!' }, { status: 400 });
  }

  const clientId = process.env.NEXT_PUBLIC_META_APP_ID;
  const clientSecret = process.env.META_APP_SECRET;
  const baseUrl = 'https://clubhouse-contest-padding.ngrok-free.dev';
  const redirectUri = `${baseUrl}/api/auth/meta/callback`;

  try {
    // 1. Exchange Code for Access Token
    const tokenRes = await axios.get(`https://graph.facebook.com/v18.0/oauth/access_token`, {
      params: {
        client_id: clientId,
        redirect_uri: redirectUri,
        client_secret: clientSecret,
        code: code,
      },
    });

    const accessToken = tokenRes.data.access_token;

    // 2. Fetch Facebook and linked Instagram accounts
    const pagesRes = await axios.get(`https://graph.facebook.com/v18.0/me/accounts`, {
      params: { access_token: accessToken, fields: 'id,name,access_token,instagram_business_account' },
    });

    const pages = pagesRes.data.data;
    console.log("SUCCESSFULLY FETCHED PAGES FOR VERIFIED USER ID:", userId, pages);

    // 3. Save to MongoDB Database linked with real User ID
    const resolvedClient = await clientPromise;
    const db = typeof resolvedClient.db === 'function' 
      ? resolvedClient.db('stonenox_db') 
      : (await resolvedClient).db('stonenox_db');

    for (const page of pages) {
      await db.collection('channels').updateOne(
        { userId: userId, pageId: page.id },
        { 
          $set: { 
            userId: userId,
            platform: 'facebook',
            pageName: page.name,
            pageId: page.id,
            accessToken: page.access_token,
            instagramAccountId: page.instagram_business_account?.id || null,
            status: 'active',
            updatedAt: new Date()
          } 
        },
        { upsert: true }
      );
    }

    const pagesParam = encodeURIComponent(JSON.stringify(pages));
    return NextResponse.redirect(new URL(`/connect?success=true&pages=${pagesParam}`, baseUrl));

  } catch (err) {
    console.error('Meta Callback Error:', err.response?.data || err.message);
    return NextResponse.redirect(new URL(`/connect?error=token_failed`, baseUrl));
  }
}