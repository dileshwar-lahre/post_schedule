import { NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(request) {
  try {
    const body = await request.json();
    const { pageId, accessToken, message } = body;

    if (!accessToken || !pageId) {
      return NextResponse.json({ error: 'Page ID ya Access Token missing hai!' }, { status: 400 });
    }

    const endpoint = `https://graph.facebook.com/v18.0/${pageId}/feed`;
    
    const response = await axios.post(endpoint, {
      message: message || 'Stonenox automated post 🚀',
      access_token: accessToken,
    });

    return NextResponse.json({ 
      success: true, 
      postId: response.data.id,
      message: 'Post successfully published on Facebook!' 
    });

  } catch (error) {
    console.error('Publishing Error:', error.response?.data || error.message);
    return NextResponse.json({ 
      error: 'Post publish fail ho gayi!', 
      details: error.response?.data || error.message 
    }, { status: 500 });
  }
}