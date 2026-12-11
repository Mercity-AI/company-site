---
title: In-depth guide to fine-tuning LLMs with LoRA and QLoRA
slug: guide-to-fine-tuning-llms-with-lora-and-qlora
metaDescription: 'How QLoRA works and how to fine-tune LLMs with LoRA and QLoRA in Hugging Face, plus the latest quantization-based training methods.'
publishedAt: '2025-05-22'
createdAt: '2023-10-22'
updatedAt: '2025-05-22'
summary: >-
  In this blog we provide detailed explanation of how QLoRA works and how you
  can use it in hugging face to finetune your models. We also touch on the
  lastest quantization and LoRA based training methods!
authors:
  - name: Pranav Patel
category: PEFT Finetuning
image: >-
  https://blog-cdn.mercity.ai/blog/guide-to-fine-tuning-llms-with-lora-and-qlora/65358e7d97cd72e210afa0bd_lora-qlora.jpg
jsonld:
  abstract: >-
    This guide explains how LoRA and QLoRA fine-tune large language models and
    how to run both with the Hugging Face PEFT and bitsandbytes libraries, with
    code. QLoRA stores the base model in 4-bit NormalFloat, quantizes the
    quantization constants a second time and uses paged optimizers, while LoRA
    matrices trained in bfloat16 or float16 make up for the quantization error.
    In the guide's LoRA example at rank 32, 9,437,184 of 6,931,162,432
    parameters are trainable. It also covers small per-user adapters for
    multi-tenant serving, the LoRA variants AdaLoRA (rank allocated by layer
    importance) and LongLoRA (long-context training), QA-LoRA and DoRA, and, in
    a May 2025 update, AWQ, AffineQuant and Unsloth's dynamic 4-bit
    quantization.
  about:
    - name: QLoRA
    - name: Low-rank adaptation
      sameAs: https://en.wikipedia.org/wiki/LoRA_(machine_learning)
    - name: Model quantization
    - name: Fine-tuning
      sameAs: https://en.wikipedia.org/wiki/Fine-tuning_(deep_learning)
    - name: Parameter-efficient fine-tuning
  keywords:
    - QLoRA fine-tuning with Hugging Face
    - QLoRA vs LoRA
    - 4-bit NormalFloat NF4
    - double quantization in QLoRA
    - PEFT LoraConfig example
    - bitsandbytes 4-bit training
    - AdaLoRA vs LoRA
    - LongLoRA long context fine-tuning
    - multi-tenant LoRA adapters
    - AWQ 4-bit quantization
    - Unsloth dynamic 4-bit quantization
  citation:
    - name: PEFT library (PyPI)
      url: https://pypi.org/project/peft/
      type: page
    - name: bitsandbytes library (PyPI)
      url: https://pypi.org/project/bitsandbytes/
      type: page
    - name: QLoRA training notebook (Google Colab)
      url: >-
        https://colab.research.google.com/drive/1VoYNfYDKcKRQRor98Zbf2-9VQTtGJ24k?usp=sharing#scrollTo=FCc64bfnmd3j
      type: page
    - name: Guanaco-65B
      url: https://huggingface.co/timdettmers/guanaco-65b
      type: model
    - name: >-
        EfficientDM: Efficient Quantization-Aware Fine-Tuning of Low-Bit
        Diffusion Models
      url: https://arxiv.org/abs/2310.03270
      type: paper
    - name: >-
        LongLoRA: Efficient Fine-tuning of Long-Context Large Language Models
      url: https://arxiv.org/abs/2309.12307
      type: paper
    - name: >-
        AdaLoRA: Adaptive Budget Allocation for Parameter-Efficient Fine-Tuning
      url: https://arxiv.org/abs/2303.10512
      type: paper
    - name: >-
        AWQ: Activation-aware Weight Quantization for LLM Compression and
        Acceleration
      url: https://arxiv.org/pdf/2306.00978
      type: paper
    - name: >-
        AffineQuant: Affine Transformation Quantization for Large Language Models
      url: https://arxiv.org/html/2403.12544v1
      type: paper
    - name: Unsloth dynamic 4-bit quantization
      url: https://unsloth.ai/blog/dynamic-4bit
      type: page
  faq:
    - q: How does QLoRA fine-tuning work?
      a: >-
        QLoRA stores the base model's weights in 4-bit NormalFloat (NF4),
        quantizes the quantization constants a second time (double quantization)
        and uses paged optimizers to reduce memory. During the forward and
        backward passes the weights are dequantized and LoRA matrices kept in
        bfloat16 or float16 are trained, so computation runs in higher
        precision, storage stays in 4 bits, and training compensates for the
        quantization error.
    - q: "QLoRA vs LoRA: what is the difference?"
      a: >-
        LoRA is a standalone fine-tuning method that trains two small low-rank
        matrices in place of the full weight update. QLoRA quantizes the base
        model to 4 bits and uses LoRA to correct the errors that quantization
        introduces. In the QLoRA paper's comparison the T5 family lost no
        performance, but QLoRA needed more LoRA adapters, and the authors
        suggest applying them to all linear transformer blocks along with the
        query, key and value layers.
    - q: >-
        How do you set up LoRA and QLoRA fine-tuning in Hugging Face?
      a: >-
        With the Hugging Face PEFT library, a LoraConfig sets the rank r,
        lora_alpha, lora_dropout and optional target_modules, and get_peft_model
        wraps the model for training. In Mercity's example with r=32 on the
        query_key_value layers, 9,437,184 of 6,931,162,432 parameters were
        trainable. For QLoRA, the model is first loaded through bitsandbytes
        with a BitsAndBytesConfig set to 4-bit nf4 and double quantization.
    - q: >-
        Why use PEFT adapters such as LoRA to serve many users from one model?
      a: >-
        Fine-tuning a separate full model for every user gives better accuracy
        but means storing, loading and serving many large models, while training
        one shared model for all users lowers accuracy. PEFT adapters such as
        LoRA avoid both problems: each user or dataset gets its own adapter of
        about 6MB to 8MB, applied to one shared base model, which is much faster
        to do in production.
    - q: >-
        Which 4-bit quantization methods does Mercity's May 2025 update cover?
      a: >-
        Mercity's May 2025 update covers three quantization methods. AWQ uses
        activation distributions to find and protect salient weight channels,
        and its 4-bit inference on LLaMA-2 70B ran more than 3x faster than
        FP16. AffineQuant applies affine transformations to weights and
        activations and reports a C4 perplexity of 15.76 on LLaMA2-7B at W4A4.
        Unsloth's dynamic 4-bit quantization uses under 10% more VRAM than
        standard bitsandbytes 4-bit and shrank Llama 3.2 Vision (11B) from 20GB
        to 6.5GB.
    - q: >-
        How can Mercity help with fine-tuning a large model on limited GPU
        memory with QLoRA?
      a: >-
        Mercity fine-tunes models for companies under memory and cost limits,
        choosing QLoRA, LoRA or full fine-tuning against a benchmark built for
        the client's task, and its model optimization work ships with
        before-and-after benchmarks on the client's own tasks. Its team has
        fine-tuned models from small T5 models to Falcon-180B, and its open
        research includes a log on pretraining four dense 1B models, with
        pruning and 4-bit quantization experiments. Mercity has a lot of
        experience with this work, has worked with many clients and has taken
        these models to production for them.
---

<div class="rich-text w-richtext"><p>LoRA (low-rank adaptation) fine-tunes a large language model by training small low-rank matrices next to its frozen weights, instead of updating every weight. QLoRA does the same on a base model stored in 4-bit NormalFloat, which cuts memory further, while the LoRA matrices make up for the quantization error. In this guide&#x27;s example at rank 32, only 9,437,184 of 6,931,162,432 parameters are trainable. Below we walk through both with Hugging Face PEFT and bitsandbytes code, then the variants that grew out of LoRA.</p><p>Language Models like GPT-4 have become the de facto standard in the NLP industry for building products and applications. These models are capable of performing a plethora of tasks and can easily adapt to new tasks using <a href="/blog-post/advanced-prompt-engineering-techniques/">Prompt Engineering Techniques</a>. But these models also present a massive challenge around training. Massive models like GPT-4 cost millions of dollars to train, hence we use smaller models in production settings. </p><p>But smaller models on the other hand cannot generalize to multiple tasks, and we end up having multiple models for multiple tasks of multiple users. This is where PEFT techniques like LoRA come in, these techniques allow you to train large models much more efficiently compared to fully finetuning them. In this blog, we will walk through LoRA, QLoRA, and other popular techniques that emerged specifically from LoRA.</p><h2 id="what-is-peft-finetuning">What is PEFT Finetuning?</h2><p><a href="/blog-post/fine-tuning-llms-using-peft-and-lora/">PEFT Finetuning</a> is Parameter Efficient Fine Tuning, a set of fine-tuning techniques that allows you to fine-tune and train models much more efficiently than normal training. PEFT techniques usually work by reducing the number of trainable parameters in a neural network. The most famous and in-use PEFT techniques are Prefix Tuning, P-tuning, LoRA, etc. LoRA is perhaps the most used one. LoRA also has many variants like QLoRA and LongLoRA, which have their own applications.</p><h3 id="why-use-peft-finetuning">Why use PEFT Finetuning?</h3><p>There are many reasons to use PEFT techniques, they have become the go-to way to finetune LLMs and other models. But here are some reasons why even enterprises and large businesses like to use these approaches.</p><h4 id="saves-time">Saves Time</h4><p>As the number of trainable parameters decreases, you have to spend less time on training. But that’s only one part of it. With less trainable parameters, you can train models much faster, and as a result test models much faster too. With more time on your hands, you can spend it on testing different models, different datasets different techniques, and whatnot.</p><p>Also, with more time you can train your models for much longer periods of time leading to a much lower loss, along with an increased batch size as PEFT techniques are heavily optimized for memory usage.</p><h4 id="saves-money">Saves Money</h4><p>This goes without saying but PEFT can save you a ton of money on computing costs. As mentioned, because of heavy memory optimizations, you don’t need to rent instances with high amounts of VRAM, as you can fit bigger batches in smaller VRAM. This saves money on the compute and allows you to train on much bigger datasets leveraging the advantage of fitting in larger batch sizes.</p><h4 id="easily-build-multi-tenancy-architecture-services">Easily build Multi-Tenancy architecture services</h4><p>As said, because LLMs have become so large and complicated to serve and handle, it’s almost impossible to train specialized models for users. If you have multiple users, you can either take on the complicated task of finetuning a new model every time a new user comes in, or you can just finetune the same model on the new data for the new user. Both approaches have their own set of issues, if you finetune a new model for every user, it will lead to better accuracy but then you have to handle massive models, load them into memory, store them, process them, etc, it’s an architecture hell and can cause big issues if you make a small mistake. Training the same model for all users is much easier, but then the model accuracy drops significantly.</p><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:1600pxpx"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/guide-to-fine-tuning-llms-with-lora-and-qlora/65358e23a1841692bce3fdde_pZkMHXa1_5JDK-50qaL33QmXp3A_QHlenbmoeLOLZjeAwjV_4JMC258-7ft_nQP0SWwDiGjpdWAwzXoHdH9e24xopk6UPhjVfKqcpGpgmDDJ5KVju6bhb7i1z7qa8SO3MW2RPjQalY3yC66Yx3arBco.jpg"/></div></figure><p>PEFT finetuning on the other hand takes the best of both worlds and lets you build small <strong>adapters</strong> that you can pair with models and get customized results. These adapters can be finetuned for specific datasets or specific users. These adapters are very small, 6MB-8MB, and you only need to apply these adapters to the large model, which is much faster to do in a production environment.</p><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:1600pxpx"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/guide-to-fine-tuning-llms-with-lora-and-qlora/65358e237ecc65ca6bff3e86_pIAt6GubybV8S1uucMNhmD6r3YgBFMH10yfupxAN-0sMvjakr6kerdmhrxFpzh4NySfz83mDUHEXQXSVRCZ9cYGUJkraPYJVxNdq63WzpO30yHRr7jNQBfh9fJ0oxD7jzVPUTHZpQY536m2xoLn_D4.jpg"/></div></figure><h2 id="lora-finetuning">LoRA Finetuning</h2><p>LoRA is the most popular and perhaps the most used PEFT technique, but was released back in 2021 in <a href="https://arxiv.org/abs/2012.13255">this</a> paper. LoRA is more of an adapter approach, where it introduces new parameters into the model to train the model through these new parameters. The trick is in how the new params are introduced and merged back into the model, <strong>without</strong> increasing the total number of params in the model.</p><h3 id="how-lora-works">How LoRA works?</h3><p>As mentioned before, LoRA is an adapter-based approach, but new parameters are added only for the training step, they are not introduced as a part of the model. This keeps the model size completely the same and still offers the flexibility of parameter-efficient finetuning. Here’s a more detailed explanation of how it works.</p><p>LoRA works by breaking down the weight update matrix into smaller matrices and using them to train the model. Take a look at the diagram below, the ΔW<sub>AxB </sub>is the weight update matrix, the matrix of <em>learned</em> changes from backpropagation, this is the same size as the number of parameters we need to update to finetune our model. This matrix, or any matrix, can be represented as a set of smaller matrices, presented here as A and B with <em>r</em> as their rank. The <em>r</em> parameter controls the size of the smaller matrices.</p><p>These smaller matrices can then be used to train the model using normal backpropagation but updating the parameters in the smaller matrices rather than updating directly in the model. We basically learn the ΔW through the smaller matrices. These smaller matrices can then be multiplied together to get back the original matrix. As these matrices are much smaller, this process uses fewer parameters and as a result much fewer computation resources. This also results in smaller checkpoints as you don’t have to store the whole model, but just the smaller matrices.</p><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:1219pxpx"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/guide-to-fine-tuning-llms-with-lora-and-qlora/65358e2365a382945ff60dd2_oqMjFlY7MeAQFHy2IvqYbKYLaAHWFt2mxQXorwdv0ohg-OhpmF5X5MltxKvE6CgXW9OAyUFplEMKFxGR01DBUQEivGUX44l4tzKQoQWBniwVz5bGR8awfBBJhlOwJ-tqQXPdoAd86E2Ys-GBSCPvdmk.jpg"/></div></figure><h3 id="lora-finetuning-with-huggingface">LoRA finetuning with HuggingFace</h3><p>To implement LoRA finetuning with HuggingFace, you need to use the <a href="https://pypi.org/project/peft/">PEFT library</a> to inject the LoRA adapters into the model and use them as the update matrices.</p><div class="w-embed"><pre>
<code class="language-py">
from transformers import AutoModelForCausalLM
from peft import get_peft_config, get_peft_model, LoraConfig, TaskType

model = AutoModelForCausalLM.from_pretrained(model_name_or_path, device_map="auto", trust_remote_code=True) # load the model

peft_config = LoraConfig(
    task_type=TaskType.CAUSAL_LM, inference_mode=False, r=32, lora_alpha=16, lora_dropout=0.1,
    target_modules=['query_key_value'] # optional, you can target specific layers using this
) # create LoRA config for the finetuning

model = get_peft_model(model, peft_config) # create a model ready for LoRA finetuning

model.print_trainable_parameters() 
# trainable params: 9,437,184 || all params: 6,931,162,432 || trainable%: 0.13615586263611604
</code>
</pre></div><p>Once this is done, you can train the model as you would normally do. But this time it will take much less time and compute resources as it normally does.</p><h2 id="qlora-finetuning">QLoRA Finetuning</h2><p>QLoRA is a finetuning technique that combines a high-precision computing technique with a low-precision storage method. This helps keep the model size small while still making sure the model is still highly performant and accurate.</p><h3 id="how-does-qlora-work">How does QLoRA work?</h3><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:1600pxpx"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/guide-to-fine-tuning-llms-with-lora-and-qlora/65358e232cf7056045158369_kAizskrUxOXNivr5h5E4TCPBYNX_J8JTGZKYgd7lVTFSGPKHrZKvQZp1faQG5KfNmIsf_G-m2QzJf6Z5wuaPpURbeXo4VioqFcL8aNHccc3Pzwzlf8QLXI9maqVYxgBnRBOiUYDxKRbUex2iXTODbMA.jpg"/></div></figure><p>QLoRA works by introducing 3 new concepts that help to reduce memory while keeping the same quality performance. These are <strong>4-bit Normal Float</strong>, <strong>Double Quantization,</strong> and <strong>Paged Optimizers</strong>. Let’s talk about these 3 very important concepts in detail.</p><h4 id="4-bit-normal-float">4-Bit Normal Float</h4><p>4-bit NormalFloat or NF is a new <em>information-theoretically optimal</em> data type built on top of Quantile Quantization techniques. 4-Bit NF works by estimating the 2<sup>k</sup> + 1 (k is the number of bits) quantiles in a 0 to 1 distribution, then normalizing its values into the [-1, 1] range. Once we have that, we can also normalize our neural network weights into the [-1, 1] range and then quantize into the quantiles we got from step 2.</p><p>Here’s an example of what quantile quantization looks like</p><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:1125pxpx"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/guide-to-fine-tuning-llms-with-lora-and-qlora/65358e23515cf733600388f4_7xYu7pLVD0_QDWRkB3GtH8WC4HZIyQBrfYpeESnmcLUQltE1FpKFno3USa6R6NhgHD11UOTssJbikqIa2hSB4P_2okBSyVO8pxxmDZbJ40LKbp323ayLshQ4XE59BYV_2Q5lYycQFrnKfFWS_CmCeKQ.jpg"/></div></figure><p>You can see that there are “buckets” or “bins” of data where the data is quantized. Both the numbers 2 and 3 fall into the same quantile, 2. This quantization process allows you to use fewer numbers by “rounding off” to the nearest quantile.</p><h4 id="double-dequantization">Double Dequantization</h4><p>Double quantization is the process of quantizing the quantization constants used during the quantization process in the 4-bit NF quantization. This is not important, but can save 0.5 bits per parameter on average, as mentioned in the paper. This helps with the process because QLoRA uses Block-wise k-bit Quantization, meaning instead of quantizing all the weights together, we create multiple chunks or blocks of weights which are then quantized independently.</p><p>This block-wise method leads to multiple quantization constants being created, which then once again can be quantized to save additional space. This is okay because the number of quantization constants is low and hence not a lot of computing or storage is required.</p><h4 id="error-reduction-with-lora-tuning">Error Reduction with LoRA Tuning</h4><p>As shown before, quantile quantization creates buckets or bins for a large range of numbers. This process leads to placing multiple different numbers into the same buckets, for example, two numbers 2 and 3 can be converted into 3 during the quantization process. This leads to an error of 1 being introduced during the dequantization of weights.</p><p>Here is a graphical representation of these errors on a larger distribution of weights of a neural network.</p><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:1361pxpx"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/guide-to-fine-tuning-llms-with-lora-and-qlora/65358e23a61fd7828ed079ca_MZdJdD5ihusfmdnu1iO-YUGQ0KaM4PZXWCFu5z4hOi6k8bCR41fMHVU-JNKu11M9t9BOrVq-cYwZysc0xwIt5LV5SGafLhggn-mvA_p3aPB9bc2Yzjpx0qALyVguZ23AEWYXnx5LYvyxIWNxwPMH4dc.jpg"/></div></figure><p>This error is why QLoRA is more of a finetuning mechanism than a standalone quantization strategy. Although it can be used for 4-bit inference. When fine-tuning with QLoRA we use the <a href="/blog-post/fine-tuning-llms-using-peft-and-lora/#lora---low-rank-adaptation">LoRA tuning mechanism</a> of creating 2 smaller weight update matrices and then using them to update the weights of the neural network. Here, we keep the LoRA matrices in a higher precision format, like <a href="https://cloud.google.com/blog/products/ai-machine-learning/bfloat16-the-secret-to-high-performance-on-cloud-tpus">brain float 16</a> or float 16 and during the backpropagation and forward pass the weights of the network are also de-quantized. So the actual training is still happening in higher precision formats, but the storage is still in lower precision. This causes quantization errors to emerge, but the model training itself is able to compensate for these inefficiencies in the quantization process.</p><p>Hence, the LoRA training with higher precision helps the model learn about and reduce the quantization errors.</p><h3 id="how-is-qlora-different-from-lora">How is QLoRA different from LoRA?</h3><p>QLoRA and LoRA both are finetuning techniques, but QLoRA uses LoRA as an accessory to fix the errors introduced during the quantization errors. LoRA in itself is more of a standalone finetuning technique.</p><h3 id="qlora-finetuning-with-huggingface">QLoRA finetuning with HuggingFace</h3><p>To do QLoRA finetuning with HuggingFace, you need to install both the <a href="https://pypi.org/project/bitsandbytes/">BitsandBytes library</a> and the PEFT library. The BitsandBytes library takes care of the 4-bit quantization and the whole low-precision storage and high-precision compute part. The PEFT library will be used for the LoRA finetuning part.</p><div class="w-embed"><pre>
<code class="language-py">
import torch
from peft import prepare_model_for_kbit_training, LoraConfig, get_peft_model
from transformers import AutoTokenizer, AutoModelForCausalLM, BitsAndBytesConfig

model_id = "EleutherAI/gpt-neox-20b"
bnb_config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_use_double_quant=True,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_compute_dtype=torch.bfloat16
) # setup bits and bytes config

model = AutoModelForCausalLM.from_pretrained(model_id, quantization_config=bnb_config, device_map={"":0})

model.gradient_checkpointing_enable()
model = prepare_model_for_kbit_training(model) # prepares the whole model for kbit training

config = LoraConfig(
    r=8, 
    lora_alpha=32, 
    target_modules=["query_key_value"], 
    lora_dropout=0.05, 
    bias="none", 
    task_type="CAUSAL_LM"
)

model = get_peft_model(model, config) # Now you get a model ready for QLoRA training
</code>
</pre></div><p>And then once again you can move to normal training using the HF trainer. Check out this <a href="https://colab.research.google.com/drive/1VoYNfYDKcKRQRor98Zbf2-9VQTtGJ24k?usp=sharing#scrollTo=FCc64bfnmd3j">colab notebook</a> as a guide for QLoRA training.</p><h2 id="qlora-vs-standard-finetuning">QLoRA vs Standard Finetuning</h2><p>In the paper, researchers provide a very detailed comparison between QLoRA, LoRA, and Full Finetuning of a network.</p><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:1190pxpx"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/guide-to-fine-tuning-llms-with-lora-and-qlora/65358e23a61fd7828ed079d3_iFgh5dLJlkXuia76nlzEeGFJaHuZk0d27_qMY4dIPcigc3lBDNZnnyybIXrjzCFDJ4aOLC5OU5eUa3m5anHnq7F70bNGG8ql9DMFjaHT2nlgBAqqft5ojwrnILo1Q1UfdbtGqth8lFumRthtk281fvA.jpg"/></div></figure><p>As you can see in the above table, there is no loss of performance whatsoever in the T5 model family upon training with QLoRA and even with Double Quantization, we don’t see any major differences. One significant difference is the number of LoRA adapters required. In the paper, the authors mention that they needed more LoRA adapters for QLoRA finetuning, compared to normal LoRA finetuning. The authors suggest applying the LoRA adapters on all the linear transformer blocks along with the query, key, and value layers.</p><p>Even for the much bigger language models, performance remains the same:</p><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:1186pxpx"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/guide-to-fine-tuning-llms-with-lora-and-qlora/65358e233b0593b2e2dce709_-cLgG3H7dbGRuFqh3m0OHfHHqnXNC9qoGEk7ANjagwAiex64QT1ayNQ86Jcfa1qOjuSqSy8BzVVdsBXyKDNMGlm_X1hCnhyNnCpY_W6ycUn2UYvYT0kgvNlcmnXulLvRbyGDn64YoexaSMMYTr4-7Mk.jpg"/></div></figure><p>Hence the authors trained a model on top of the base LLaMA models, <a href="https://huggingface.co/timdettmers/guanaco-65b">Guanaco</a>. This is a 33 billion parameter model, trained on the OASST1 dataset. At the time of its release, it became a state-of-the-art model and achieved <strong>99.3%</strong> performance relative to ChatGPT. Even though other models have lesser models like Vicuna 13B, and Guanaco33B because of the use of 4-bit precision used less memory than the 13B model.</p><h2 id="other-variants-of-lora-finetuning">Other variants of LoRA finetuning</h2><h3 id="qa-lora">QA LoRA</h3><p>QA LoRA is another fine-tuning technique built on top of QLoRA, introduced in <a href="https://arxiv.org/abs/2310.03270">this</a> paper. QALoRA was mainly released for finetuning diffusion models, but can easily be generalized for training any type of models, just like LoRA.</p><p>The difference between QLoRA and QALoRA is that QALoRA is <em>quantization aware</em> meaning the weights of the LoRA adapters are also quantized along with the weights of the model during the finetuning process. This helps in more efficient training as there is no need for the conversion step to update the models during the backpropagation process.</p><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:1332pxpx"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/guide-to-fine-tuning-llms-with-lora-and-qlora/65358e23d7d446708a1eec24_mR-H3Wh2jk0zRKaY7FQCRQANOZNaQNV62RwDzf28bcUQBHHg5ei75Q0M1lHLqL-VTAjiWCHGhzzwUhFbZYso-uVZ-sTabL78mpR3eEAmLAZNEmthk8n9oDaCPKdf4r0KaZjLPs3sbxBn-fF0r7Ggfuk.jpg"/></div></figure><h3 id="longlora">LongLoRA</h3><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:1600pxpx"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/guide-to-fine-tuning-llms-with-lora-and-qlora/65358e2317daafaf293fb79c_wSYLsK_nzksoc9Wzl4UjQW68U8F451DuQCVh7_TzN_icR9iRnzOx0v26S0rEcMgbDgYprqBBcoU8FQhqGo9j-9w9WHr-O04EBoukXwwVXAa3GFkm4te8ElCs4nHEEh1T-xurHGQRQiVzfLjCz8b0VD8.jpg"/></div></figure><p><a href="https://arxiv.org/abs/2309.12307">LongLoRA</a> is yet another variation of the LoRA finetuning technique, but this technique is specifically for training longer context models. LongLoRA works by using something called <strong>SHIFT SHORT ATTENTION</strong>. This method creates chunks or groups of the tokens, in which the attention is calculated independently. This method allows LongLoRA to scale to a much longer context because of the distributed workload.</p><p>Along with this, the authors show the need to use the LoRA on the normalization and the embedding layers too for this method to work properly.</p><h3 id="adalora">AdaLoRA</h3><p>In traditional LoRA, you fix a rank r for every layer. But different layers contribute differently to model performance. </p><p>What <a href="https://arxiv.org/abs/2303.10512">AdaLoRA </a>(Adaptive LoRA) does is dynamically allocate the parameter budget i.e. rank to weight matrices based on their importance during training. This avoids the uniform rank allocation of LoRA, which can be suboptimal for layers of varying significance.  Important layers (usually the top transformer layers) receive higher ranks, while less critical ones are pruned.</p><p>It does so by mimicking the SVD (Singular value decomposition) algorithm for the weight matrices and updating the weights through their singular values:</p><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:637px"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/guide-to-fine-tuning-llms-with-lora-and-qlora/682f9f271dfebe56a0445a06_AD_4nXf5OKq5Se4xLnekVb5kZrxEK298VQiyXn_CTw6pqd7Q31KoAq1o-8F2kwncU9jbeSC-w5_nFtCyqq_l-xPwGA1_LyMWJBXR1SbGbTvIeEbXOG2IcJsyoK3V2x88J8RXyfi8002iDw.jpg"/></div></figure><h3 id="dora">DoRA</h3><p><a href="https://arxiv.org/pdf/2402.09353">DoRA </a>decomposes high-rank LoRA layers into structured single-rank components, allowing for dynamic pruning of parameter budget based on their importance to specific tasks during training, which makes the most of the limited parameter budget. It introduces r′ pairs of single-rank matrices, each acting as a LoRA component. During training, DoRA evaluates the contribution of each component to the overall performance and prunes components with smaller contributions</p><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:1196px"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/guide-to-fine-tuning-llms-with-lora-and-qlora/682f9f270f51d8769902a253_AD_4nXe557d4mk2wd2AUnZITtRY6PcjRtnLzKQyj8HX7EBHfMUIblwR4b4UTCZHa6OC9hiDUjehweOJejBytIw_KydBH2Ca3OMIda3CfHphTc56BPiDh3RdUpUsm0VUEiB5t9BqS8kyz.jpg"/></div></figure><p>Instead of using a standard LoRA layer, DoRA reinterprets it as:</p><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:1046px"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/guide-to-fine-tuning-llms-with-lora-and-qlora/682f9f27cc46e85b462743ad_AD_4nXc41tOO91LNa9L7XwHMl_2MzsU1-LAi4kUNx18N6Jr261oEwRVATpTTJcOgXnf_TQjj5moXLVR7BXVk5BfQYQAASi0QuTvUUs5HHOaTttwSkYZWxpdol5KIf6mU25tk4095c7Allg.jpg"/></div></figure><p>Here r′ represents the number of LoRA components. A LoRA component is a triplet of A<sub>i</sub>, B<sub>i</sub>, and c<sub>i</sub>, where A<sub>i</sub> and B<sub>i</sub> are single-rank matrices, shaped as d×1 and 1×d respectively. c<sub>i</sub> is a scalar used for pruning the component, it is set to 0 if the component is to be pruned. </p><p>DoRA can directly be integrated by the following modifications in the LoRAconfig:</p><div class="w-embed"><pre>
<code class="language-py">

config = LoraConfig(
    r=8, 
    lora_alpha=32, 
    target_modules=["query_key_value"], 
    lora_dropout=0.05, 
    bias="none", 
    task_type="CAUSAL_LM",
    use_dora=True # simply pass True here to use DoRA
)

model = get_peft_model(model, config) # Now you get a model ready for QLoRA training
</code>
</pre></div><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:1325px"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/guide-to-fine-tuning-llms-with-lora-and-qlora/682f9f27b92cc05d5f1d923c_AD_4nXc0Fa-KzkKwd7i273CUbdvH-gO434ojJq89CJOzJK_B-1dfcunK2eeaRZKUA34mLGhOoVxa_uaItndXPy6YPNO40GryYXRn4AbvHLRJ2q7_yGzsLBxlkMwFuvxFtGLbZdr5Xresew.jpg"/></div></figure><h2 id="modern-quantization-strategies-05-2025">Modern Quantization Strategies (05-2025)</h2><p>Here are some modern quantization strategies that tend to work really well.</p><h3 id="awq-activation-aware-weight-quantization">AWQ (Activation-aware Weight Quantization)</h3><p><a href="https://arxiv.org/pdf/2306.00978">AWQ</a> is a post-training quantization (PTQ) technique designed to compress large language models (LLMs) into low-bit formats—specifically 4-bit—without compromising performance. Unlike traditional quantization methods that treat all weights uniformly, AWQ intelligently identifies and preserves a small subset of <em>salient</em> weights that are critical for maintaining model accuracy. </p><p>What sets AWQ apart is its approach, rather than analyzing weights directly, it evaluates activation distributions to determine which weight channels are most important. This method eliminates the need for backpropagation or reconstruction, making the process both efficient and highly generalizable across different domains and modalities.</p><p>AWQ consistently delivers strong results across various benchmarks, including instruction tuned and multimodal LLMs. For example, it enables efficient 4-bit inference on large models like LLaMA-2 70B, achieving over 3× speedup compared to FP16 implementations—on both desktop and mobile GPUs.</p><h3 id="affinequant">AffineQuant</h3><p><a href="https://arxiv.org/html/2403.12544v1">AffineQuant</a> introduces a novel approach to post-training quantization (PTQ) by leveraging affine transformations to optimize the distributions of both weights and activations. Unlike conventional methods that rely on simple scaling, AffineQuant uses transformation matrices to more accurately align pre- and post-quantization outputs, effectively minimizing quantization errors.</p><p>By applying an affine transformation matrix, it adjusts the data distribution to better fit the quantization function, reducing quantization errors. To ensure that the transformation is reversible, AffineQuant employs a gradual mask optimization method, initially focusing on diagonal elements and gradually extending to other elements (ensuring invertability). This approach aligns with the Levy-Desplanques theorem, guaranteeing the invertibility of the transformation.</p><figure class="w-richtext-align-center w-richtext-figure-type-image" style="max-width:839px"><div><img alt="" loading="lazy" src="https://blog-cdn.mercity.ai/blog/guide-to-fine-tuning-llms-with-lora-and-qlora/682f9f27e7a75d2528741bcb_AD_4nXdC0zY3zTJnXsuoNbGX8QC3a8vn1U4b1r8UJ3Zec42Lu0D5b3j2uQTwzp8krhvewwp6LYLqr6tnQ5egEdqBVWlncPbRRvoadQXzPBN3bEPj8Wn7advMgYKhbBo0FjAg-UdxqzLO.jpg"/></div></figure><p>AffineQuant sets new standards for PTQ in LLMs. For instance, it achieves a C4 perplexity of 15.76 on the LLaMA2-7B model using W4A4 quantization—surpassing previous methods like OmniQuant. On zero-shot tasks, it reaches an impressive average accuracy of 58.61% with 4/4-bit quantization on LLaMA-30B, marking a notable leap in performance over existing techniques.</p><h3 id="dynamic-4-bit-quantization">Dynamic 4-bit Quantization</h3><p><a href="https://unsloth.ai/blog/dynamic-4bit">Dynamic 4-Bit Quantization</a>, as implemented by <a href="https://huggingface.co/collections/unsloth/unsloth-4-bit-dynamic-quants-67503bb873f89e15276c44e7">Unsloth</a>, offers a flexible approach to quantizing LLMs. Unlike static quantization methods, dynamic quantization adjusts to the model's precision levels on the fly during runtime, ensuring better performance and resource usage.</p><p>Built on top of BitsandBytes (BnB) 4-bit quantization, this dynamic strategy offers visible accuracy improvements while using &lt;<strong>10%</strong> more VRAM compared to standard BnB 4-bit implementations</p><p>Unsloth's dynamic 4-bit quantization has shown to provide accurate and reliable results, often outperforming standard 4-bit quantization methods. For instance, while standard quantization may degrade model performance, Unsloth's approach maintains high accuracy, reducing memory usage significantly. For example, compressing Llama 3.2 Vision (11B) from 20GB to just 6.5GB while maintaining its high accuracy.</p><h2 id="how-finetuning-improves-model-performance-for-your-business">How finetuning improves model performance for your business</h2><p>If you are considering finetuning a model for your business, you are probably correct. But data becomes an important part of the process, take a look at our <a href="/blog-post/using-chatgpt-to-build-synthetic-datasets/">synthetic data generation guide</a>. However, there are many ways fine-tuned models can improve the performance of your business by providing customization. Finetuning the models helps you customize the model to your specific needs and knowledge. You can use an RAG pipeline to customize the model, but sometimes the knowledge is so vast that embedding and similarity searches are not enough, that’s where customization via finetuning comes in.</p><p>If you need finetuned models for your business, <a href="/contact/">reach out</a>, don’t be shy. We have a ton of experience in finetuning all kinds of models, from small T5 models to massive models like Falcon180B. We have seen it all.</p></div>
