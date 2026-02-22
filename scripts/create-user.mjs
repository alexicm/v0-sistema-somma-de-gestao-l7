import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing Supabase credentials');
  process.exit(1);
}

// Create admin client with service role key
const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

async function createUser() {
  try {
    console.log('Creating user in Supabase Auth...');
    
    const { data, error } = await supabase.auth.admin.createUser({
      email: 'alex.icm.rs@gmail.com',
      password: '258510@Alexicm',
      email_confirm: true,
      user_metadata: {}
    });

    if (error) {
      console.error('Error creating user:', error.message);
      process.exit(1);
    }

    console.log('✅ User created successfully!');
    console.log('User ID:', data.user.id);
    console.log('Email:', data.user.email);
    console.log('Email confirmed:', data.user.email_confirmed_at ? 'Yes' : 'No');
    console.log('\nYou can now login with:');
    console.log('Email: alex.icm.rs@gmail.com');
    console.log('Password: 258510@Alexicm');
    
  } catch (error) {
    console.error('Unexpected error:', error);
    process.exit(1);
  }
}

createUser();
