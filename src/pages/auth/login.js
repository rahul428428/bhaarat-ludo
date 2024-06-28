import { useCallback, useState , useEffect  } from 'react';
import Head from 'next/head';
import NextLink from 'next/link';
import { useRouter } from 'next/navigation';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  Box,
  Button,
  Link,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography
} from '@mui/material';
import { useAuth } from 'src/hooks/use-auth';
import { Layout as AuthLayout } from 'src/layouts/auth/layout';
import { Logo } from 'src/components/logo';

const Page = () => {
  const router = useRouter();
  const auth = useAuth();
  const [method, setMethod] = useState('mobile');
  const [otpSent, setOtpSent] = useState(false);
  const [resendTimer, setResendTimer] = useState(10);
   const [showResendButton, setShowResendButton] = useState(false);
  
  const formik = useFormik({
    initialValues: {
      mobile: '',
      otp: '',
      submit: null
    },
    validationSchema: Yup.object({
      mobile: Yup
        .string()
        .matches(/^[0-9]+$/, "Must be only digits")
        .min(10, 'Must be at least 10 digits')
        .max(15, 'Must be at most 15 digits')
        .required('Mobile number is required'),
      otp: otpSent
        ? Yup.string()
            .length(6, 'OTP must be 6 digits')
            .required('OTP is required')
        : Yup.string()
    }),
    onSubmit: async (values, helpers) => {
      if (!otpSent) {
        try {
          const response = await fetch('/api/auth/userlogin', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({ phone_number: values.mobile })
          });

          if (response.ok) {
            setOtpSent(true);
            setMethod('otp'); // Set the tab to OTP
            setResendTimer(10);
            setShowResendButton(false);
          } else {
            const errorData = await response.json();
            helpers.setErrors({ submit: errorData.message });
          }
        } catch (err) {
          helpers.setErrors({ submit: err.message });
        } finally {
          helpers.setSubmitting(false);
        }
      } else {
        try {
          await auth.signInWithOTP(values.mobile, values.otp);                  // custom hook fo otp login
          router.push('/');
        } catch (err) {
          helpers.setErrors({ submit: err.message });
        } finally {
          helpers.setSubmitting(false);
        }
      }
    }
  });
  
  useEffect(() => {
    let timer;
    if (otpSent && resendTimer > 0) {
      timer = setTimeout(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    } else if (resendTimer === 0) {
      setShowResendButton(true);
    }
    return () => clearTimeout(timer);
  }, [otpSent, resendTimer]);


  const handleMethodChange = useCallback(
    (event, value) => {
      setMethod(value);
    },
    []
  );

  const handleResendOTP = async () => {
    try {
      const response = await fetch('/api/auth/userlogin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ phone_number: formik.values.mobile })
      });

      if (response.ok) {
        setResendTimer(10);
        setShowResendButton(false);
      } else {
        const errorData = await response.json();
        formik.setErrors({ submit: errorData.message });
      }
    } catch (err) {
      formik.setErrors({ submit: err.message });
    }
  };

  const handleSkip = useCallback(
    () => {
      auth.skip();
      router.push('/');
    },
    [auth, router]
  );

  return (
    <>
      <Head>
        <title>
          Login
        </title>
      </Head>
      <Box
        sx={{
          backgroundColor: 'background.paper',
          flex: '1 1 auto',
          alignItems: 'center',
          display: 'flex',
          justifyContent: 'center'
        }}
      >
        
        <Box
          sx={{
            maxWidth: 550,
            px: 3,
            py: '100px',
            width: '100%',
            
          }}
        > 
        

          <div>
            
            <Stack
              spacing={1}
              sx={{ mb: 3 }}
            >
              <Typography variant="h4">
                Login
              </Typography>
              <Typography
                color="text.secondary"
                variant="body2"
              >
                Don&apos;t have an account?
                &nbsp;
                Login directly
              </Typography>
            </Stack>
            <Tabs
              onChange={handleMethodChange}
              sx={{ mb: 3 , marginTop : '30px'}}
              value={method}
            >
              <Tab
                label="Phone Number"
                value="mobile"
              />
              {otpSent && (
                <Tab
                  label="OTP"
                  value="otp"
                />
              )}
            </Tabs>
            <form
              noValidate
              onSubmit={formik.handleSubmit}
            >
              <Stack spacing={3}>
                <TextField
                  error={!!(formik.touched.mobile && formik.errors.mobile)}
                  fullWidth
                  helperText={formik.touched.mobile && formik.errors.mobile}
                  label="Enter Phone Number"
                  name="mobile"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  type="text"
                  value={formik.values.mobile}
                  disabled={otpSent}
                  InputProps={{
                    inputProps: {
                      style: {fontSize: '15px' }
                    }
                  }}
                />
                 {otpSent && (
                  <>
                    <TextField
                      error={!!(formik.touched.otp && formik.errors.otp)}
                      fullWidth
                      helperText={formik.touched.otp && formik.errors.otp}
                      label="Enter OTP"
                      name="otp"
                      onBlur={formik.handleBlur}
                      onChange={formik.handleChange}
                      type="text"
                      value={formik.values.otp}
                      InputProps={{
                        inputProps: {
                          style: { textAlign: 'center', fontSize: '25px', fontWeight: 700 }
                        }
                      }}
                    />
                    {!showResendButton ? (
                      <Typography sx={{ mt: 2 }}>
                        Resend OTP in {resendTimer} seconds
                      </Typography>
                    ) : (
                      <Button
                        onClick={handleResendOTP}
                        sx={{ mt: 2 }}
                      >
                        Resend OTP
                      </Button>
                    )}
                  </>
                )}
              </Stack>
               
              {formik.errors.submit && (
                <Typography
                  color="error"
                  sx={{ mt: 3 }}
                  variant="body2"
                >
                  {formik.errors.submit}
                </Typography>
              )}
              <Button
                fullWidth
                size="large"
                sx={{ mt: 3, marginBottom : '-15%' }}
                type="submit"
                variant="contained"
              >
                {otpSent ? 'Verify OTP' : 'Continue'}
              </Button>
              {/* <Button
                fullWidth
                size="large"
                sx={{ mt: 3 }}
                onClick={handleSkip}
              >
                Skip authentication
              </Button> */}
            </form>
          </div>
        </Box>
      </Box>
    </>
  );
};

Page.getLayout = (page) => (
  <AuthLayout>
    {page}
  </AuthLayout>
);

export default Page;
