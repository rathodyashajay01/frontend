import { Card, CardContent, Typography } from "@mui/material";

export default function StatCard({
  title,
  value,
}: {
  title: string;
  value: number | string;
}) {
  return (
    <Card>
      <CardContent>
        <Typography color="text.secondary">{title}</Typography>
        <Typography sx={{ fontWeight: 600 }} variant="h4">
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}
