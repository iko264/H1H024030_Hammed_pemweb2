<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ProgramStudi;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProgramStudiController extends Controller
{
    public function index(): JsonResponse
    {
        $daftar = ProgramStudi::query()->orderBy('kode')->get();

        return response()->json([
            'sukses' => true,
            'data' => $daftar,
        ]);
    }

    public function mahasiswa(Request $request, ProgramStudi $programStudi)
    {
        $perHalaman = min($request->integer('per_halaman', 10), 100);

        $daftar = Mahasiswa::where('program_studi_id', $programStudi->id)
            ->with('programStudi')
            ->orderBy('nama')
            ->paginate($perHalaman);

        return MahasiswaResource::collection($daftar);
    }
}
