<?php

namespace App\Http\Controllers;

use App\Models\Sales;
use Illuminate\Http\Request;

class SalesController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(Sales::all());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'product_name' => 'required|string|max:255',
            'q1_sales' => 'required|numeric',
            'q2_sales' => 'required|numeric',
            'q3_sales' => 'required|numeric',
            'q4_sales' => 'required|numeric',
            'target' => 'required|numeric',
        ]);

        $salesData = Sales::create($validated);
        return response()->json($salesData, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Sales $sales)
    {
        return response()->json($sales);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'product_name' => 'sometimes|string|max:255',
            'q1_sales' => 'sometimes|numeric',
            'q2_sales' => 'sometimes|numeric',
            'q3_sales' => 'sometimes|numeric',
            'q4_sales' => 'sometimes|numeric',
            'target' => 'sometimes|numeric',
        ]);
        $sales = Sales::findOrFail($id);
        $sales->update($validated);
        return response()->json($sales);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        Sales::destroy($id);
        return response()->json(['message' => 'Sales record deleted successfully']);
    }
}
