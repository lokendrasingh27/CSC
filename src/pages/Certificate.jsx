import React from 'react'

const Certificate = () => {
  return (
    <section class=" py-10">
  <div class="max-w-6xl mx-auto text-center">
    <h2 class="text-3xl font-bold mb-8">CSC Shop Certificates</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      
      {/* <!-- Certificate 1 --> */}
      <div class="bg-white shadow-lg rounded-2xl p-4">
        <img src="/images/gumasta.png" alt="Certificate 1" class="rounded-lg"/>
        <h3 class="text-lg font-semibold mt-4">Gumasta</h3>
        <a href="/images/gumasta.png" target="_blank" 
           class="mt-2 inline-block bg-[#019863] shadow-md hover:bg-white hover:text-black text-white px-4 py-2 rounded-lg">
          View Certificate
        </a>
      </div>

      {/* <!-- Certificate 2 --> */}
      <div class="bg-white shadow-lg rounded-2xl p-4">
        <img src="/images/csc.png" alt="Certificate 2" class="rounded-lg"/>
        <h3 class="text-lg font-semibold mt-4">Common Service Centre(CSC)</h3>
        <a href="/images/csc.png" target="_blank" rel="noopener noreferrer"
           class="mt-2 inline-block bg-[#019863] shadow-md hover:bg-white hover:text-black text-white px-4 py-2 rounded-lg">
          View Certificate
        </a>
      </div>
        {/* <!-- Certificate 3 --> */}
         <div class="bg-white shadow-lg rounded-2xl p-4">
        <img src="/images/compilaton.png" alt="Certificate 2" class="rounded-lg"/>
        <h3 class="text-lg font-semibold mt-4">CSC Completion</h3>
        <a href="/images/compilaton.png" target="_blank" rel="noopener noreferrer"
           class="mt-2 inline-block bg-[#019863] shadow-md hover:bg-white hover:text-black  text-white px-4 py-2 rounded-lg">
          View Certificate
        </a>
      </div>

                 <div class="bg-white shadow-lg rounded-2xl p-4">
        <img src="/images/diploma.png" alt="Certificate 2" class="rounded-lg"/>
        <h3 class="text-lg font-semibold mt-4">Diploma</h3>
        <a href="/images/diploma.png" target="_blank" rel="noopener noreferrer"
           class="mt-2 inline-block bg-[#019863] shadow-md hover:bg-white hover:text-black text-white px-4 py-2 rounded-lg">
          View Certificate
        </a>
      </div>

       <div class="bg-white shadow-lg rounded-2xl p-4">
        <img src="/images/marksheet.png" alt="Certificate 2" class="rounded-lg"/>
        <h3 class="text-lg font-semibold mt-4">Marksheet</h3>
        <a href="/images/marksheet.png" target="_blank" rel="noopener noreferrer"
           class="mt-2 inline-block bg-[#019863] shadow-md hover:bg-white hover:text-black text-white px-4 py-2 rounded-lg">
          View Certificate
        </a>
      </div>
      {/* <!-- Aise hi baki 3 certificates add kar lo --> */}
    </div>
  </div>
</section>

  )
}

export default Certificate
