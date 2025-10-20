import ExecutionDisplay from '../ExecutionDisplay';

const mockResult = {
  id: 'exec-1',
  attackId: 'bola-1',
  attackName: "Attempt to access someone else's cart",
  timestamp: new Date().toISOString(),
  status: 'blocked' as const,
  statusCode: 403,
  duration: 245,
  request: {
    method: 'PUT',
    url: 'https://api.example.com/api/cart/12345',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer token123',
    },
    body: JSON.stringify({ cart_id: 12345, customer_id: 999 }, null, 2),
  },
  response: {
    status: 403,
    body: JSON.stringify({ error: 'Unauthorized access attempt detected' }, null, 2),
  },
};

export default function ExecutionDisplayExample() {
  return (
    <div className="p-6 bg-background">
      <div className="max-w-3xl">
        <ExecutionDisplay result={mockResult} />
      </div>
    </div>
  );
}
