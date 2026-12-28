import {signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, createUserWithEmailAndPassword, getAuth} from 'firebase/auth';
import {useState} from 'react';
import {app} from '../../firebase';
import {Container, Paper, Typography, TextField, Button, ButtonGroup} from '@mui/material';

function Registration() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const auth = getAuth(app);
  const googleProvider = new GoogleAuthProvider();

  // Handles Signup with email and password
  const handleSignup = async (e) => {
    try {
      e.preventDefault();
      await createUserWithEmailAndPassword(auth, email, password);
      // Redirect or show success message
      console.log('User registered successfully' + email);
    }
    catch (error) {
      //setLoginError(error.message);
      console.log(error);
    }
  }

  // Handles login with email and password
  const handleLogin = async (e) => {
    try {
      e.preventDefault();
      await signInWithEmailAndPassword(auth, email, password);
      // Redirect or show success message
      console.log('User logged in successfully' + email);
    }
    catch (error) {
      console.log(error);
    }
  };

  // Handles Google Sign-In
  const handleGoogleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      // Redirect or show success message
      console.log('User signed in with Google');
    }
    catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <Container maxWidth="xs">
        <Paper elevation={10} sx={{ padding: 2, marginTop: 5 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Register
        </Typography>
        <form onSubmit={handleLogin}>
          <TextField
            label="Email"
            variant="outlined"
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            label="Password"
            type="password"
            variant="outlined"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button type="submit" variant="contained" color="primary" fullWidth>
            Login
          </Button>
        </form>
        <ButtonGroup variant="contained" aria-label="Basic button group" 
        sx={{
          marginTop: 2,
          textAlign: 'center',
          mx: 'auto'
          }}>
          <Button variant="outlined" onClick={handleSignup}>
              Sign Up
          </Button>
          <Button variant="outlined" onClick={handleGoogleSignIn}>
            Sign in with Google
          </Button>
          </ButtonGroup>
        </Paper>
      </Container>
      
    </div>
  )
}

export default Registration;