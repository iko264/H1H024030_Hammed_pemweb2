<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class KemampuanToken
{
    public function handle(Request $request, Closure $next, string ...$kemampuan): Response
    {
        $pengguna = $request->user();

        if ($pengguna === null || $pengguna->currentAccessToken() === null) {
            return response()->json([
                'sukses' => false,
                'pesan' => 'Token tidak valid atau belum dikirim',
            ], 401);
        }

        $dimiliki = $pengguna->currentAccessToken()->abilities ?? [];

        foreach ($kemampuan as $butuh) {
            if (in_array($butuh, $dimiliki, true) === false) {
                return response()->json([
                    'sukses' => false,
                    'pesan' => 'Akses ditolak: token tidak memiliki kemampuan ini',
                ], 403);
            }
        }

        return $next($request);
    }
}
