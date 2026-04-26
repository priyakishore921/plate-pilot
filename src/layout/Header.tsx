import { Box, Link, Typography } from "@mui/material"
import { Link as RouterLink} from 'react-router-dom';

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export const Header = ({
  title,
  subtitle,
}: HeaderProps) => {
  const dayOfWeek = new Date().toLocaleDateString('en-US', { weekday: 'long' });

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: {
          xs: 'column',
          md: 'row'
        },
        alignItems: {
          xs: 'flex-start',
          md: 'center',
        },
        gap: {
          xs: 0.5,
          md: 2,
        },
        mb: 2,
        padding: '16px',    
      }}
    >
      <Box>
        <Link component={RouterLink} to="/" style={{
          textDecoration: 'none',
          color: 'text.primary',
        }}>
        
          <Typography variant="h1">{title}</Typography>

          { subtitle && (
            <Typography variant="body2">{subtitle}</Typography>
          )}
        </Link>
        
      </Box>

      <Typography
        variant="h4"
        sx={{
          marginLeft: {
            md: '150px',
          },
          color: 'secondary.main',
        }}
      >{dayOfWeek}</Typography>
    </Box>
  )
}
